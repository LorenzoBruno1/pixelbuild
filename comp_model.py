"""Whole-comp adaptation model: how high-elo players change their items against the full enemy team and with their own.

The enemy team is reduced to 6 traits (measured profiles), the 4 allies to 3 more.
Tried and dropped (2026-11-28): "allies who usually buy anti-heal". Players do not skip theirs for it, and the
trait only stood in for Thornmail tanks. For each (role, champion class) group and each item,
a ridge logistic regression learns how each trait moves the purchase odds, starting from the champion's own
purchase rate (offset). Champions of a group share the slopes, so rare champions benefit from the whole class.
Only slopes at least 2 standard errors from zero are kept.

p(item | champion, role, enemies) = sigmoid( logit(base rate of the champion-role) + w . z(enemies) )
"""
import numpy as np

FEATURES = ["enemyAPShare", "healers", "tanks", "assassins", "heavyCC", "ranged", "allyAPShare", "allyTanks", "allyHeavyCC"]
# feature -> (reason when above average, reason when below)
LABELS = {"enemyAPShare": ("magic damage", "physical damage"), "healers": ("healers", "few healers"), "tanks": ("tanks", "few tanks"),
          "assassins": ("assassins", "few assassins"), "heavyCC": ("heavy crowd control", "little crowd control"),
          "ranged": ("ranged champions", "few ranged champions"),
          "allyAPShare": ("your team deals mostly magic damage", "your team deals mostly physical damage"),
          "allyTanks": ("your team has tanks", "your team has no tank"),
          "allyHeavyCC": ("your team has heavy crowd control", "your team has little crowd control")}
TAG = {"healers": "Healer", "tanks": "Tank", "assassins": "Assassin", "heavyCC": "HeavyCC", "allyTanks": "Tank", "allyHeavyCC": "HeavyCC"}
MIN_RATE, MIN_GAMES, RIDGE, Z_KEEP = 0.03, 20, 2.0, 2.0


def traits(enemies, prof, ranged, allies=()):
    p, a = [prof.get(e, {}) for e in enemies], [prof.get(e, {}) for e in allies]
    ap = lambda xs: float(np.mean([x.get("apShare", 0.5) for x in xs])) if xs else 0.5
    return [ap(p), *[sum(TAG[f] in x.get("tags", []) for x in p) for f in ("healers", "tanks", "assassins", "heavyCC")],
            sum(e in ranged for e in enemies),
            ap(a), *[sum(TAG[f] in x.get("tags", []) for x in a) for f in ("allyTanks", "allyHeavyCC")]]


def targets(g):
    """Items that define the build: first 4 completed items + boots."""
    return set(g["legend"][:4]) | ({g["boots"]} if g["boots"] else set())


def logit(p):
    p = min(max(p, 0.01), 0.99)
    return float(np.log(p / (1 - p)))


def fit_one(Z, y, off):
    w = np.zeros(Z.shape[1])
    for _ in range(25):  # Newton steps with ridge
        p = 1 / (1 + np.exp(-(off + Z @ w)))
        H = Z.T @ (Z * (p * (1 - p))[:, None]) + RIDGE * np.eye(Z.shape[1])
        step = np.linalg.solve(H, Z.T @ (y - p) - RIDGE * w)
        w += step
        if np.abs(step).max() < 1e-6:
            break
    se = np.sqrt(np.diag(np.linalg.inv(H)))
    return np.where(np.abs(w) / se >= Z_KEEP, w, 0.0)


def group_of(champ, role):
    return f"{role}|{champ['tags'][0]}"


def fit(rows, champs, prof):
    """rows: participant-games with champ, role, enemies, allies, legend, boots. Returns the model dict (JSON-ready)."""
    ranged = {c for c, ch in champs.items() if ch["stats"]["attackrange"] >= 350}
    X = np.array([traits(g["enemies"], prof, ranged, g["allies"]) for g in rows])
    mean, std = X.mean(0), X.std(0) + 1e-9
    Z = (X - mean) / std
    base = {}  # (champ, role) -> {item: smoothed share}
    by_cr = {}
    for i, g in enumerate(rows):
        by_cr.setdefault((g["champ"], g["role"]), []).append(i)
    for key, idx in by_cr.items():
        cnt = {}
        for i in idx:
            for it in targets(rows[i]):
                cnt[it] = cnt.get(it, 0) + 1
        base[key] = {it: (k + 0.5) / (len(idx) + 1) for it, k in cnt.items()}
    groups = {}
    by_group = {}
    for i, g in enumerate(rows):
        if g["champ"] in champs:
            by_group.setdefault(group_of(champs[g["champ"]], g["role"]), []).append(i)
    for gk, idx in by_group.items():
        cnt = {}
        for i in idx:
            for it in targets(rows[i]):
                cnt[it] = cnt.get(it, 0) + 1
        items = {}
        for it, k in cnt.items():
            if k < MIN_GAMES or k / len(idx) < MIN_RATE:
                continue
            y = np.array([it in targets(rows[i]) for i in idx], dtype=float)
            off = np.array([logit(base[(rows[i]["champ"], rows[i]["role"])].get(it, 0.5 / (len(by_cr[(rows[i]["champ"], rows[i]["role"])]) + 1)))
                            for i in idx])
            w = fit_one(Z[idx], y, off)
            if w.any():
                items[str(it)] = [round(float(v), 3) for v in w]
        groups[gk] = {"games": len(idx), "items": items}
    return {"features": FEATURES, "mean": mean.round(4).tolist(), "std": std.round(4).tolist(),
            "ranged": sorted(ranged), "groups": groups}, base


def predict(model, champ, role, enemies, rates, prof, names=None, allies=None):
    """rates: the champion-role's {item: share}. Returns items sorted by how much this comp raises them.
    allies=None (team unknown): ally traits stay at their average and move nothing."""
    z = (np.array(traits(enemies, prof, set(model["ranged"]), allies or ())) - model["mean"]) / model["std"]
    if allies is None:
        z[6:] = 0
    out = []
    for it, w in model["groups"].get(group_of(champ, role), {}).get("items", {}).items():
        b = rates.get(it) or rates.get(int(it))
        if not b:
            continue  # never recommend an item this champion does not build
        contrib = np.array(w) * z
        p = 1 / (1 + np.exp(-(logit(b) + contrib.sum())))
        top = int(np.argmax(np.abs(contrib)))
        f, more = FEATURES[top], z[top] > 0
        because = LABELS[f][0 if more else 1] if contrib[top] else None
        side = (allies or ()) if f.startswith("ally") else enemies
        who = [names.get(e, e) if names else e for e in side if TAG.get(f) in prof.get(e, {}).get("tags", [])] if f in TAG and more else []
        out.append(dict(item=int(it), base=round(b, 3), p=round(float(p), 3), lift=round(float(p - b), 3), because=because, champions=who))
    return sorted(out, key=lambda x: -x["lift"])


def evaluate(model, base, rows, champs, prof):
    """Score a model fitted without `rows` against what those players really bought.
    Returns (summary, set of (group, item) whose log-loss beats the champion's plain base rate)."""
    ranged, mean, std = set(model["ranged"]), np.array(model["mean"]), np.array(model["std"])
    gain, n = {}, {}
    ll_base = ll_model = 0.0
    hi = dict(games=0, bought=0, base=0.0, predicted=0.0)  # cases where the comp moves an item up by 10+ points
    for g in rows:
        rates = base.get((g["champ"], g["role"]))
        if not rates or g["champ"] not in champs:
            continue
        gk = group_of(champs[g["champ"]], g["role"])
        items = model["groups"].get(gk, {}).get("items", {})
        if not items:
            continue
        z = (np.array(traits(g["enemies"], prof, ranged, g["allies"])) - mean) / std
        t = targets(g)
        for it, w in items.items():
            b = rates.get(int(it))
            if not b:
                continue
            pb = 1 / (1 + np.exp(-logit(b)))
            p = 1 / (1 + np.exp(-(logit(b) + float(np.dot(w, z)))))
            y = int(it) in t
            lb, lm = -np.log(pb if y else 1 - pb), -np.log(p if y else 1 - p)
            gain[(gk, it)] = gain.get((gk, it), 0.0) + lb - lm
            n[(gk, it)] = n.get((gk, it), 0) + 1
            ll_base += lb
            ll_model += lm
            if p - pb >= 0.10:
                hi["games"] += 1
                hi["bought"] += y
                hi["base"] += pb
                hi["predicted"] += p
    good = {k for k, v in gain.items() if v > 0}
    k = hi["games"] or 1
    summary = dict(testRows=len(rows), itemsTested=len(gain), itemsBetter=len(good),
                   logLossGainPct=round(100 * (ll_base - ll_model) / (ll_base or 1), 2),
                   boosted=dict(cases=hi["games"], baseRate=round(hi["base"] / k, 3), predicted=round(hi["predicted"] / k, 3),
                                actual=round(hi["bought"] / k, 3)))
    return summary, good


def _selftest():
    rng = np.random.default_rng(0)
    Z = rng.normal(size=(2000, 2))
    y = (rng.random(2000) < 1 / (1 + np.exp(-(1.5 * Z[:, 0])))).astype(float)
    w = fit_one(Z, y, np.zeros(2000))
    assert 1.2 < w[0] < 1.8 and w[1] == 0, w  # recovers the true slope, drops the null one


_selftest()
