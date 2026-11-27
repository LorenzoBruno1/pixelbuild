"""Deterministic graph extraction for the vault: every [[wikilink]] and #profile tag becomes an edge.

Usage: python3 graph_vault.py      (writes graphify-out/.graphify_ast.json, the structural half of /graphify)
Generated notes (Champions, Items, Runes) are fully described by their links, so no LLM is needed for them;
the LLM pass only covers the hand-written notes. Rerun after gen_vault.py.
"""
import json, os, re

ROOT = os.path.dirname(os.path.abspath(__file__))
VAULT = os.path.join(ROOT, "vault")
LINK = re.compile(r"\[\[([^\]|#]+)")
TAG = re.compile(r"#(AP|AD|Healer|HeavyCC|Tank|Assassin)\b")
# (folder, section heading or line prefix) -> relation
SECTIONS = [("Champions", "Classes", "has_class"), ("Champions", "| Runes", "uses_rune"), ("Champions", "**Face à", "lane_matchup"),
            ("Champions", "- ", "situational_item"), ("Champions", "| ", "builds_item"), ("Champions", "**Objets", "builds_item"),
            ("Items", "**Se construit", "builds_from"), ("Items", "**Mène", "builds_into"), ("Runes", "Arbre", "in_tree"),
            ("Runes", "- ", "contains"), ("Patches", "### ", "changes"), ("Patches", "- ", "changes")]
SKIP = {("Items", "## Quand les pros"), ("Items", "## Acheté en réaction")}  # inverse of champion edges, already present


def node_id(rel_path):
    return "_".join(re.sub(r"\W", "_", seg.lower()) for seg in rel_path[:-3].split("/"))


def main():
    notes = {}
    for d, _, files in os.walk(VAULT):
        if "/." in d:
            continue
        for f in files:
            if f.endswith(".md"):
                rel = os.path.relpath(os.path.join(d, f), VAULT)
                notes[f[:-3]] = rel
    nodes = {node_id(rel): dict(id=node_id(rel), label=name, file_type="document", source_file=os.path.join(VAULT, rel), source_location=None)
             for name, rel in notes.items()}
    edges = {}

    def concept(label, prefix="concept"):
        nid = prefix + "_" + re.sub(r"\W", "_", label.lower())
        nodes.setdefault(nid, dict(id=nid, label=label, file_type="concept", source_file=None, source_location=None))
        return nid

    for name, rel in notes.items():
        folder, src, section = rel.split("/")[0] if "/" in rel else "", node_id(rel), ""
        for line in open(os.path.join(VAULT, rel), encoding="utf-8"):
            if line.startswith("## "):
                section = line.strip()
            if any(folder == f and section.startswith(h) for f, h in SKIP):
                continue
            rel_name = next((r for f, p, r in SECTIONS if f == folder and (line.startswith(p) or section.startswith(p))), "references")
            for target in LINK.findall(line):
                target = target.strip()
                tgt = node_id(notes[target]) if target in notes else concept(target)
                if tgt != src:
                    edges.setdefault((src, tgt, rel_name), dict(source=src, target=tgt, relation=rel_name, confidence="EXTRACTED", confidence_score=1.0,
                                                                source_file=os.path.join(VAULT, rel), source_location=None, weight=1.0))
            if folder == "Champions" and line.startswith("Tags"):
                for t in TAG.findall(line):
                    tgt = concept(t, "profile")
                    edges.setdefault((src, tgt, "has_profile"), dict(source=src, target=tgt, relation="has_profile", confidence="EXTRACTED",
                                                                     confidence_score=1.0, source_file=os.path.join(VAULT, rel), source_location=None, weight=1.0))
    out = dict(nodes=list(nodes.values()), edges=list(edges.values()), input_tokens=0, output_tokens=0)
    assert all(e["source"] in nodes and e["target"] in nodes for e in out["edges"])
    os.makedirs(os.path.join(ROOT, "graphify-out"), exist_ok=True)
    with open(os.path.join(ROOT, "graphify-out", ".graphify_ast.json"), "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False)
    rels = {}
    for e in out["edges"]:
        rels[e["relation"]] = rels.get(e["relation"], 0) + 1
    print(f"{len(out['nodes'])} nodes, {len(out['edges'])} edges: {rels}")


if __name__ == "__main__":
    main()
