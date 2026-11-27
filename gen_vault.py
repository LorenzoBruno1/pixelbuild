"""Generate the Obsidian vault's game-data notes (latest patch).

Usage: python3 gen_vault.py          (run analyze.py first to include observed builds)
Sources: Data Dragon (names, texts, stats), CommunityDragon game files (exact spell values per rank),
web/data/builds/*.json (builds observed in high-elo games). Rewrites vault/Champions, vault/Items, vault/Runes only.
"""
import collections, json, os, re, shutil, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor

DD = "https://ddragon.leagueoflegends.com"
CD = "https://raw.communitydragon.org/latest/game/data/characters"
ROOT = os.path.dirname(os.path.abspath(__file__))
VAULT = os.path.join(ROOT, "vault")
BUILDS = os.path.join(ROOT, "web", "data", "builds")
STAT = {0: "AP", 1: "Armor", 2: "AD", 3: "AS", 5: "MR", 6: "MS", 7: "Crit", 8: "Crit Dmg", 10: "AH", 11: "Max HP",
        12: "Current HP", 13: "Missing HP", 18: "Lethality"}
SHARDS = {5001: "Health Scaling", 5002: "Armor", 5003: "Magic Resist", 5005: "Attack Speed", 5007: "Ability Haste",
          5008: "Adaptive Force", 5010: "Move Speed", 5011: "Health", 5013: "Tenacity & Slow Resist"}
ROLES = {"TOP": "Top", "JUNGLE": "Jungle", "MIDDLE": "Mid", "BOTTOM": "ADC", "UTILITY": "Support"}
COND = {"enemyAP": "AP", "enemyAD": "AD", "enemyTanks": "tanks", "enemyAssassins": "assassins", "enemyHealers": "healers", "enemyHeavyCC": "heavy CC"}


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "build-collector/0.1"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.load(r)


def clean(html):
    text = re.sub(r"<br\s*/?>", "\n", html or "")
    return re.sub(r"\n{3,}", "\n\n", re.sub(r"<[^>]+>", "", text)).strip()


def fname(name):
    return re.sub(r'[\\/:*?"<>|#^\[\]]', "", name).strip()


def write(folder, name, body):
    with open(os.path.join(VAULT, folder, fname(name) + ".md"), "w") as f:
        f.write(body)


def reset(folder):
    path = os.path.join(VAULT, folder)
    shutil.rmtree(path, ignore_errors=True)
    os.makedirs(path)


def pct(x):
    return f"{x * 100:.0f}%"


def num(v):
    return f"{v:.3g}" if isinstance(v, float) and v != int(v) else str(int(v))


def ranks(values, n, offset=1):
    vals = [num(v) for v in values[offset:offset + n]]
    return vals[0] if len(set(vals)) == 1 else " / ".join(vals)


def formula(calc, dv):
    out = []
    for p in calc.get("mFormulaParts", []):
        t = p.get("__type", "")
        stat = ("bonus " if p.get("mStatFormula") == 2 else "") + STAT.get(p.get("mStat", 0), f"stat{p.get('mStat')}")
        if t == "NamedDataValueCalculationPart":
            out.append(dv.get(p["mDataValue"], p["mDataValue"]))
        elif t == "StatByCoefficientCalculationPart":
            out.append(f"{p.get('mCoefficient', 0) * 100:.4g}% {stat}")
        elif t == "StatByNamedDataValueCalculationPart":
            v = dv.get(p["mDataValue"], p["mDataValue"])
            out.append(f"{v} × {stat}" if not re.fullmatch(r"[\d. /]+", v) else
                       " / ".join(f"{float(x) * 100:.4g}%" for x in v.split(" / ")) + f" {stat}")
        elif t == "NumberCalculationPart":
            out.append(num(p.get("mNumber", 0)))
        elif t == "ByCharLevelInterpolationCalculationPart":
            out.append(f"{num(p.get('mStartValue', 0))}→{num(p.get('mEndValue', 0))} (niv. 1→18)")
        else:
            out.append(t.replace("CalculationPart", ""))  # shortcut: nested part types shown by name, render them if notes need it
    return " + ".join(out)


def spell_numbers(sp, n):
    """Exact values from the game files: cooldown, cost, every data value and calculation, per rank."""
    if not sp:
        return "_Valeurs non trouvées dans les fichiers du jeu._\n"
    dv = {d["name"]: ranks(d.get("values", [0]), n) for d in sp.get("DataValues", []) if d.get("values")}
    lines = []
    if sp.get("cooldownTime"):
        lines.append(f"- **Cooldown** : {ranks(sp['cooldownTime'], n)} s")
    if sp.get("mana") and any(sp["mana"]):
        lines.append(f"- **Coût** : {ranks(sp['mana'], n, 0)}")
    rng = sp.get("castRangeDisplayOverride") or sp.get("castRange")
    if rng and max(rng) < 25000:
        lines.append(f"- **Portée** : {ranks(rng, n)}")
    for name, calc in sp.get("mSpellCalculations", {}).items():
        if isinstance(calc, dict) and calc.get("mFormulaParts"):
            lines.append(f"- `{name}` = {formula(calc, dv)}")
    if dv:
        lines.append("- Valeurs : " + " · ".join(f"`{k}` {v}" for k, v in dv.items()))
    return "\n".join(lines) + "\n"


def game_files(cid):
    try:
        b = get(f"{CD}/{cid.lower()}/{cid.lower()}.bin.json")
    except (urllib.error.URLError, TimeoutError, json.JSONDecodeError):
        return None
    root = next((v for k, v in b.items() if k.endswith("/CharacterRecords/Root")), {})
    spells = [b.get(p, {}).get("mSpell") for p in root.get("spells", [])]
    passive = b.get(root.get("mCharacterPassiveSpell", ""), {}).get("mSpell")
    return spells, passive


def load_builds():
    if not os.path.isdir(BUILDS):
        return {}, {}
    builds = {f[:-5]: json.load(open(os.path.join(BUILDS, f))) for f in os.listdir(BUILDS) if f.endswith(".json") and not f.startswith("_")}
    prof_path = os.path.join(BUILDS, "_profiles.json")
    return builds, (json.load(open(prof_path)) if os.path.exists(prof_path) else {})


def build_section(b, champ, names, item, rune, spell, patch_link):
    """Writes one Builds/<Champion> <Role>.md note per role and returns the champion's summary that links to them."""
    if not b:
        return "_Pas encore de données de parties._\n"
    summary = [f"Source : {sum(r['games'] for r in b['roles'].values())} parties Maître+ (patchs {', '.join(sorted(b['patches']))}), patch de référence {b['patch']}.\n"]
    for role, r in sorted(b["roles"].items(), key=lambda x: -x[1]["games"]):
        low = " ⚠️ petit échantillon" if r["games"] < 30 else ""
        build = f"{champ} {ROLES.get(role, role)}"
        first = r.get("firstItem", [{}])[0].get("item")
        summary.append(f"- [[{build}]] : {r['games']} parties · {pct(r['winRate'])} de victoires · 1er objet {item(first) if first else '-'}{low}")
        out = [f"---\ntype: build\nchampion: \"{champ}\"\nrole: {ROLES.get(role, role)}\ngames: {r['games']}\nwinrate: {r['winRate']}\npatch: \"{b['patch']}\"\n---",
               f"# {build}\n", f"Champion : [[{champ}]] · Rôle : [[{ROLES.get(role, role)}]] · Patch : {patch_link}\n",
               f"**{r['games']} parties Maître+ · {pct(r['winRate'])} de victoires · {pct(r['pickRate'])} des parties**{low}\n"]
        row = lambda x, label: f"| {label} | {x['games']} | {pct(x['share'])} | {pct(x['winRate'])} |"
        out.append("| Choix | Parties | Part | Victoires |\n|---|---|---|---|")
        out += [row(x, "1er objet : " + item(x["item"])) for x in r.get("firstItem", [])[:3]]
        out += [row(x, "Core : " + " → ".join(item(i) for i in x["items"])) for x in r["core"]]
        out += [row(x, "Bottes : " + item(x["item"])) for x in r["boots"] if "when" not in x]
        out += [row(x, "Départ : " + " + ".join(item(i) for i in x["items"])) for x in r["starter"][:2]]
        out += [row(x, "Sorts : " + " + ".join(spell(i) for i in x["spells"])) for x in r["spells"]]
        out += [row(x, f"Compétences : {x['priority']} ({x['order']})") for x in r["skillOrder"]]
        for x in r["runes"]:
            label = (f"Runes : {rune(x['keystone'])} · {' · '.join(rune(i) for i in x['perks'])} / "
                     f"{' · '.join(rune(i) for i in x['perks2'])} · {', '.join(SHARDS.get(i, str(i)) for i in x['shards'])}")
            out.append(row(x, label))
        if r.get("items"):
            out.append("\n**Objets les plus achetés** : " + " · ".join(f"{item(x['item'])} {pct(x['share'])} ({pct(x['winRate'])} V)" for x in r["items"]))
        sit = r["situational"] + [x for x in r["boots"] if "when" in x]
        if sit:
            out.append("\n**Adaptations à la compo adverse** (achat nettement plus fréquent quand la condition est vraie) :")
            for x in sit:
                (k, n), = x["when"].items()
                extra = f", ×{x['lift']} plus souvent" if "lift" in x else ""
                out.append(f"- {item(x['item'])} si ≥ {n} {COND[k]} ennemis : {x['reason']}, {x['games']} parties, {pct(x['winRate'])} V{extra}"
                           + (", **acheté en 1er**" if x.get("rush") else ""))
        vs = sorted(r["vs"].items(), key=lambda kv: -kv[1]["games"])[:10]
        if vs:
            out.append("\n**Face à (même poste)** : " + " · ".join(f"[[{names.get(int(c), c)}]] {pct(v['winRate'])} ({v['games']})" for c, v in vs))
            lane = [(c, v["byLaneState"]) for c, v in vs if v.get("byLaneState")]
            if lane:
                out.append("\n**2e objet selon la lane, par matchup** :")
                for c, st in lane:
                    out.append(f"- vs [[{names.get(int(c), c)}]] : " + " · ".join(
                        f"{'devant' if k == 'ahead' else 'derrière'} → {item(x['secondItem'])} ({x['games']}/{x['of']})" for k, x in st.items()))
        gs = r.get("gameState")
        if gs:
            out.append(f"\n**Selon l'avance en lane** (± {gs['lead']} or face à l'adversaire direct, au moment de l'achat) :")
            out.append("| État | Décisions | 2e objet le plus pris | 3e objet le plus pris |\n|---|---|---|---|")
            for st, label in (("ahead", "Devant"), ("even", "À égalité"), ("behind", "Derrière")):
                s2, s3 = gs[st]["secondItem"], gs[st]["thirdItem"]
                fmt = lambda s: " · ".join(f"{item(x['item'])} {pct(x['share'])}" for x in s["picks"][:2]) or "-"
                out.append(f"| {label} | {s2['games']} | {fmt(s2)} | {fmt(s3)} |")
            for x in gs["shifts"][:5]:
                out.append(f"- {item(x['item'])} en {'2e' if x['slot'] == 'secondItem' else '3e'} objet : {pct(x['aheadShare'])} quand devant, "
                           f"{pct(x['behindShare'])} quand derrière → plutôt **{'devant' if x['favoredWhen'] == 'ahead' else 'derrière'}**")
        write("Builds", build, "\n".join(out) + "\n")
    return "\n".join(summary) + "\n"


def champions(v, items_by_id, runes_by_id, spells_by_id, builds, profiles, patch_link):
    reset("Champions")
    reset("Builds")
    data = get(f"{DD}/cdn/{v}/data/en_US/championFull.json")["data"]
    names = {int(c["key"]): fname(c["name"]) for c in data.values()}
    with ThreadPoolExecutor(8) as ex:
        files = dict(zip(data, ex.map(game_files, data)))
    item = lambda i: f"[[{fname(items_by_id[i])}]]" if i in items_by_id else f"#{i}"
    rune = lambda i: f"[[{fname(runes_by_id[i])}]]" if i in runes_by_id else str(i)
    spell = lambda i: f"[[{fname(spells_by_id[i])}]]" if i in spells_by_id else str(i)
    missing = 0
    for cid, c in data.items():
        s = c["stats"]
        gf = files[cid]
        missing += gf is None
        sp_files, passive_file = gf or ([None] * 4, None)
        spells = "\n".join(
            f"### {k} · {sp['name']}\n{clean(sp['description'])}\n\n**Infobulle** : {clean(sp.get('tooltip'))}\n\n"
            + spell_numbers(sp_files[j] if j < len(sp_files) else None, 3 if k == "R" else 5)
            for j, (k, sp) in enumerate(zip("QWER", c["spells"]))
        )
        tips = "\n".join(f"- {t}" for t in c.get("enemytips", []))
        ally = "\n".join(f"- {t}" for t in c.get("allytips", []))
        p = profiles.get(cid)
        profile = (f"Mesuré sur {p['n']} apparitions : **{pct(p['apShare'])} de dégâts magiques**, soins {p['healPerMin']}/min, "
                   f"contrôle {p['ccPerMin']} s/min, encaisse {p['tankPerMin']}/min.\nProfils : {' · '.join(f'[[Profil {t}]]' for t in p['tags']) or '-'}"
                   if p else "_Pas encore mesuré._")
        write("Champions", c["name"], f"""---
type: champion
id: {cid}
key: {c['key']}
patch: "{v}"
classes: [{', '.join(c['tags'])}]
profile: [{', '.join(p['tags']) if p else ''}]
resource: {c['partype'] or 'None'}
attack: {c['info']['attack']}
defense: {c['info']['defense']}
magic: {c['info']['magic']}
difficulty: {c['info']['difficulty']}
---
# {c['name']}, {c['title']}

Classes : {' · '.join(f'[[Classe {t}]]' for t in c['tags'])} · Patch : {patch_link}

## Profil mesuré en partie
{profile}

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | {s['hp']} | {s['hpperlevel']} |
| Régén PV | {s['hpregen']} | {s['hpregenperlevel']} |
| {c['partype'] or 'Ressource'} | {s['mp']} | {s['mpperlevel']} |
| Régén ressource | {s['mpregen']} | {s['mpregenperlevel']} |
| Armure | {s['armor']} | {s['armorperlevel']} |
| RM | {s['spellblock']} | {s['spellblockperlevel']} |
| AD | {s['attackdamage']} | {s['attackdamageperlevel']} |
| Vitesse d'attaque | {s['attackspeed']} | {s['attackspeedperlevel']}% |
| Portée | {s['attackrange']} | |
| Vitesse | {s['movespeed']} | |

## Passif · {c['passive']['name']}
{clean(c['passive']['description'])}

{spell_numbers(passive_file, 1)}
## Sorts
_Valeurs exactes tirées des fichiers du jeu (CommunityDragon), rang par rang. Les `{{{{ noms }}}}` de l'infobulle renvoient aux formules._

{spells}
## Builds observés (haut niveau)
{build_section(builds.get(cid), fname(c['name']), names, item, rune, spell, patch_link)}
## Conseils
**Avec :**
{ally or '-'}

**Contre :**
{tips or '-'}
""")
    return len(data), missing


def items(v, data, builds, champ_names):
    reset("Items")
    # shortcut: Summoner's Rift buyable items only; Arena/ARAM-specific items skipped until we cover those modes
    sr = {i: it for i, it in data.items()
          if it.get("maps", {}).get("11") and it["gold"]["purchasable"] and it.get("inStore", True)
          and not it.get("requiredChampion") and not it.get("requiredAlly")}
    usage = collections.defaultdict(list)  # item id -> (share, champion, role, games, winRate)
    sit = collections.defaultdict(list)
    for key, b in builds.items():
        for role, r in b["roles"].items():
            for x in r.get("items", []):
                usage[str(x["item"])].append((x["share"], champ_names.get(key, key), role, x["games"], x["winRate"]))
            for x in r["situational"] + [y for y in r["boots"] if "when" in y]:
                (k, n), = x["when"].items()
                sit[str(x["item"])].append(f"[[{champ_names.get(key, key)} {ROLES.get(role, role)}]] si ≥ {n} {COND[k]} ({x['games']} parties)")
    seen = set()
    for i, it in sorted(sr.items(), key=lambda kv: int(kv[0])):
        if it["name"] in seen:
            continue
        seen.add(it["name"])
        link = lambda ids: ", ".join(f"[[{fname(sr[x]['name'])}]]" for x in ids if x in sr) or "-"
        users = sorted((u for u in usage[i] if u[3] >= 5), key=lambda u: -u[3])[:12]
        users_md = "\n".join(f"- [[{c} {ROLES.get(r, r)}]] : acheté dans {pct(s)} des parties ({g}), {pct(w)} de victoires" for s, c, r, g, w in users)
        write("Items", it["name"], f"""---
type: item
id: {i}
patch: "{v}"
gold: {it['gold']['total']}
tags: [{', '.join(it.get('tags', []))}]
---
# {it['name']}

**Prix :** {it['gold']['total']} (recette {it['gold']['base']}) · Revente {it['gold']['sell']}

{clean(it['description'])}

**Se construit à partir de :** {link(it.get('from', []))}
**Mène à :** {link(it.get('into', []))}

## Quand les pros l'achètent
{users_md or '_Pas acheté comme objet légendaire dans nos parties._'}

## Acheté en réaction à la compo adverse
{chr(10).join('- ' + s for s in sit[i]) or '-'}
""")
    return len(seen)


PROFILE_TEXT = {
    "AP": "Au moins 60 % de ses dégâts aux champions sont magiques.",
    "AD": "Au moins 60 % de ses dégâts aux champions sont physiques.",
    "Healer": "Dans le quart supérieur des soins par minute (soins sur soi et sur les alliés).",
    "HeavyCC": "Dans le quart supérieur du temps de contrôle infligé par minute.",
    "Tank": "Dans le quart supérieur des dégâts encaissés et atténués par minute, ou classé Tank par Riot.",
    "Assassin": "Classé Assassin par Riot.",
}
ROLE_TEXT = {"Top": "Voie du haut.", "Jungle": "Jungle.", "Mid": "Voie du milieu.", "ADC": "Voie du bas, tireur.", "Support": "Voie du bas, support."}


def concepts(v, summs, profiles):
    """One note per summoner spell, role, measured profile and Riot class, so each is its own node."""
    for folder in ("Sorts d'invocateur", "Rôles", "Profils", "Classes"):
        reset(folder)
    for s in summs.values():
        if "CLASSIC" in s.get("modes", []):
            write("Sorts d'invocateur", s["name"], f"---\ntype: summoner-spell\nid: {s['key']}\npatch: \"{v}\"\n---\n# {s['name']}\n\n"
                  f"**Cooldown** : {s['cooldownBurn']} s · niveau {s['summonerLevel']}\n\n{clean(s['description'])}\n")
    for r, text in ROLE_TEXT.items():
        write("Rôles", r, f"---\ntype: role\n---\n# {r}\n\n{text} Les builds de ce rôle pointent ici (voir les rétroliens).\n")
    for t, text in PROFILE_TEXT.items():
        champs = sorted(k for k, x in profiles.items() if t in x["tags"])
        write("Profils", f"Profil {t}", f"---\ntype: profile\n---\n# Profil {t}\n\n{text} Mesuré sur nos parties Maître+ (`analyze.py`).\n\n"
              f"{len(champs)} champions ont ce profil (voir les rétroliens).\n")
    for t in ("Assassin", "Fighter", "Mage", "Marksman", "Support", "Tank"):
        write("Classes", f"Classe {t}", f"---\ntype: class\n---\n# Classe {t}\n\nClasse officielle Riot (Data Dragon). Les champions de cette classe pointent ici.\n")


def runes(v, trees):
    reset("Runes")
    n = 0
    for t in trees:
        rows = []
        for depth, slot in enumerate(t["slots"]):
            names = [r["name"] for r in slot["runes"]]
            rows.append(f"- {'Keystone' if depth == 0 else f'Ligne {depth}'} : " + " · ".join(f"[[{fname(x)}]]" for x in names))
            for r in slot["runes"]:
                n += 1
                write("Runes", r["name"], f"---\ntype: rune\nid: {r['id']}\ntree: {t['name']}\npatch: \"{v}\"\n---\n# {r['name']}\n\nArbre : [[{t['name']}]]\n\n{clean(r['longDesc'])}\n")
        write("Runes", t["name"], f"---\ntype: rune-tree\npatch: \"{v}\"\n---\n# {t['name']}\n\n" + "\n".join(rows) + "\n")
    return n


if __name__ == "__main__":
    v = get(f"{DD}/api/versions.json")[0]
    item_data = get(f"{DD}/cdn/{v}/data/en_US/item.json")["data"]
    trees = get(f"{DD}/cdn/{v}/data/en_US/runesReforged.json")
    summs = get(f"{DD}/cdn/{v}/data/en_US/summoner.json")["data"]
    items_by_id = {int(i): it["name"] for i, it in item_data.items()}
    runes_by_id = {t["id"]: t["name"] for t in trees} | {r["id"]: r["name"] for t in trees for s in t["slots"] for r in s["runes"]}
    spells_by_id = {int(s["key"]): s["name"] for s in summs.values()}
    builds, profiles = load_builds()
    champ_names = {c["id"]: fname(c["name"]) for c in get(f"{DD}/cdn/{v}/data/en_US/champion.json")["data"].values()}
    major, minor = v.split(".")[:2]
    patch_name = f"Patch {int(major) + 10}.{minor}"  # game version 16.23 = public patch 26.23
    patch_link = f"[[{patch_name}]]" if os.path.exists(os.path.join(VAULT, "Patches", patch_name + ".md")) else patch_name
    nc, miss = champions(v, items_by_id, runes_by_id, spells_by_id, builds, profiles, patch_link)
    concepts(v, summs, profiles)
    print(f"patch {v}: {nc} champions ({miss} without game files), {items(v, item_data, builds, champ_names)} items, "
          f"{runes(v, trees)} runes, builds for {len(builds)} champions")
