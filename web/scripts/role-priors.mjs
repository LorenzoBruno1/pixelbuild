// One-off, run by hand: counts how often each champion plays each position in the collected
// high-elo matches (../data/raw, read only) and writes data/roles.json, which is committed.
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const raw = path.resolve(import.meta.dirname, "../../data/raw");
const counts = {};
for (const region of fs.readdirSync(raw)) {
  const dir = path.join(raw, region);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".json.gz"))) {
    const { match } = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(dir, f))));
    if (match?.info?.queueId !== 420) continue;
    for (const p of match.info.participants) {
      if (!p.teamPosition) continue;
      const c = (counts[p.championId] ??= {});
      c[p.teamPosition] = (c[p.teamPosition] ?? 0) + 1;
    }
  }
}
fs.writeFileSync(path.resolve(import.meta.dirname, "../data/roles.json"), JSON.stringify(counts));
console.log(`roles.json: ${Object.keys(counts).length} champions`);
