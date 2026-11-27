"""Deterministic graph extraction for the vault: every [[wikilink]] becomes an edge typed by folder.

Usage: python3 graph_vault.py
Writes graphify-out/.graphify_extract.json = links of all notes + the LLM-extracted nodes of the hand-written
notes kept from the previous graphify-out/graph.json (no new LLM pass). Then run the graphify build steps.
"""
import json, os, re

ROOT = os.path.dirname(os.path.abspath(__file__))
VAULT = os.path.join(ROOT, "vault")
OUT = os.path.join(ROOT, "graphify-out")
LINK = re.compile(r"\[\[([^\]|#]+)")
# (source folder, target folder) -> relation; line-level overrides below
BY_FOLDER = {
    ("Champions", "Classes"): "has_class", ("Champions", "Profils"): "has_profile", ("Champions", "Patches"): "in_patch",
    ("Champions", "Builds"): "has_build", ("Champions", "Items"): "first_item",
    ("Builds", "Items"): "uses_item", ("Builds", "Runes"): "uses_rune", ("Builds", "Sorts d'invocateur"): "uses_summoner_spell",
    ("Builds", "Rôles"): "plays_role", ("Builds", "Patches"): "in_patch", ("Builds", "Champions"): "build_of",
    ("Runes", "Runes"): "in_tree", ("Patches", "Champions"): "changes", ("Patches", "Items"): "changes",
}
BY_LINE = [("Builds", "**Face à", "lane_matchup"), ("Builds", "- [[", "situational_item"),
           ("Items", "**Se construit", "builds_from"), ("Items", "**Mène", "builds_into"), ("Runes", "- ", "contains")]
SKIP = [("Items", "## Quand les pros"), ("Items", "## Acheté en réaction")]  # inverse of build edges


def node_id(rel_path):
    return "_".join(re.sub(r"\W", "_", seg.lower()) for seg in rel_path[:-3].split("/"))


def main():
    notes = {}
    for d, dirs, files in os.walk(VAULT):
        dirs[:] = [x for x in dirs if not x.startswith(".") and x != "graphify-out"]
        for f in files:
            if f.endswith(".md"):
                notes[f[:-3]] = os.path.relpath(os.path.join(d, f), VAULT)
    folder = lambda rel: rel.split("/")[0] if "/" in rel else ""
    nodes = {node_id(r): dict(id=node_id(r), label=n, file_type="document", source_file=r, source_location=None) for n, r in notes.items()}
    edges = {}
    for name, rel in notes.items():
        src, sf, section = node_id(rel), folder(rel), ""
        for line in open(os.path.join(VAULT, rel), encoding="utf-8"):
            if line.startswith("## "):
                section = line.strip()
            if any(sf == f and section.startswith(h) for f, h in SKIP):
                continue
            for target in LINK.findall(line):
                target = target.strip()
                if target not in notes:
                    continue  # shortcut: unresolved links (removed items, typos) are dropped, Obsidian still shows them as ghosts
                trel = notes[target]
                tgt = node_id(trel)
                if tgt == src:
                    continue
                relation = next((r for f, p, r in BY_LINE if f == sf and line.startswith(p)), None) \
                    or BY_FOLDER.get((sf, folder(trel)), "references")
                edges.setdefault((src, tgt, relation), dict(source=src, target=tgt, relation=relation, confidence="EXTRACTED",
                                                             confidence_score=1.0, source_file=rel, source_location=None, weight=1.0))
    # keep the semantic (LLM) part of the previous graph for the hand-written notes
    sem_nodes, sem_edges, hyper = [], [], []
    prev = os.path.join(OUT, "graph.json")
    if os.path.exists(prev):
        g = json.load(open(prev, encoding="utf-8"))
        fix = lambda x: x[6:] if x.startswith("vault_") and x[6:] in nodes else x
        sem_nodes = [n for n in g["nodes"] if n.get("_origin") == "semantic" and fix(n["id"]) not in nodes]
        keep = set(nodes) | {n["id"] for n in sem_nodes}
        sem_edges = [dict(e, source=fix(e["source"]), target=fix(e["target"])) for e in g["links"] if e.get("_origin") == "semantic"]
        sem_edges = [e for e in sem_edges if e["source"] in keep and e["target"] in keep]
        hyper = [dict(h, nodes=[fix(x) for x in h["nodes"]]) for h in g.get("hyperedges", [])]
    out = dict(nodes=list(nodes.values()) + sem_nodes, edges=list(edges.values()) + sem_edges, hyperedges=hyper, input_tokens=0, output_tokens=0)
    ids = {n["id"] for n in out["nodes"]}
    assert all(e["source"] in ids and e["target"] in ids for e in out["edges"])
    os.makedirs(OUT, exist_ok=True)
    json.dump(out, open(os.path.join(OUT, ".graphify_extract.json"), "w", encoding="utf-8"), ensure_ascii=False)
    rels = {}
    for e in edges.values():
        rels[e["relation"]] = rels.get(e["relation"], 0) + 1
    print(f"{len(out['nodes'])} nodes ({len(sem_nodes)} semantic kept), {len(out['edges'])} edges: {rels}")


if __name__ == "__main__":
    main()
