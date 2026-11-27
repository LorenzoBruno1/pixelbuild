"""Generate the Obsidian vault's game-data notes from Data Dragon (latest patch).

Usage: python3 gen_vault.py
Rewrites vault/Champions, vault/Items, vault/Runes. Hand-written folders are never touched.
"""
import json, os, re, shutil, urllib.request

DD = "https://ddragon.leagueoflegends.com"
VAULT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "vault")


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


def champions(v):
    reset("Champions")
    data = get(f"{DD}/cdn/{v}/data/en_US/championFull.json")["data"]
    for c in data.values():
        s = c["stats"]
        spells = "\n".join(
            f"### {k} · {sp['name']}\nCooldown: {sp['cooldownBurn']} · Coût: {sp['costBurn']}\n\n{clean(sp['description'])}\n"
            for k, sp in zip("QWER", c["spells"])
        )
        tips = "\n".join(f"- {t}" for t in c.get("enemytips", []))
        write("Champions", c["name"], f"""---
type: champion
id: {c['id']}
patch: "{v}"
classes: [{', '.join(c['tags'])}]
resource: {c['partype'] or 'None'}
attack: {c['info']['attack']}
defense: {c['info']['defense']}
magic: {c['info']['magic']}
difficulty: {c['info']['difficulty']}
---
# {c['name']}, {c['title']}

Classes : {' · '.join(f'[[{t}]]' for t in c['tags'])}

## Stats de base (niv. 1 → +par niveau)
| Stat | Base | /niv |
|---|---|---|
| PV | {s['hp']} | {s['hpperlevel']} |
| Armure | {s['armor']} | {s['armorperlevel']} |
| RM | {s['spellblock']} | {s['spellblockperlevel']} |
| AD | {s['attackdamage']} | {s['attackdamageperlevel']} |
| Vitesse d'attaque | {s['attackspeed']} | {s['attackspeedperlevel']}% |
| Portée | {s['attackrange']} | |
| Vitesse | {s['movespeed']} | |

## Passif · {c['passive']['name']}
{clean(c['passive']['description'])}

## Sorts
{spells}
## Jouer contre
{tips or '-'}

## Builds observés
_Rempli par l'analyse des parties (à venir)._
""")
    return len(data)


def items(v):
    reset("Items")
    data = get(f"{DD}/cdn/{v}/data/en_US/item.json")["data"]
    # shortcut: Summoner's Rift buyable items only; Arena/ARAM-specific items skipped until we cover those modes
    sr = {i: it for i, it in data.items()
          if it.get("maps", {}).get("11") and it["gold"]["purchasable"] and it.get("inStore", True)
          and not it.get("requiredChampion") and not it.get("requiredAlly")}
    seen = set()
    for i, it in sorted(sr.items(), key=lambda kv: int(kv[0])):
        if it["name"] in seen:
            continue
        seen.add(it["name"])
        link = lambda ids: ", ".join(f"[[{fname(sr[x]['name'])}]]" for x in ids if x in sr) or "-"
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
_Rempli par l'analyse des parties (à venir)._
""")
    return len(seen)


def runes(v):
    reset("Runes")
    trees = get(f"{DD}/cdn/{v}/data/en_US/runesReforged.json")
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
    print(f"patch {v}: {champions(v)} champions, {items(v)} items, {runes(v)} runes")
