// Shared with the browser: no secrets here.
export const REGIONS = [
  ["euw", "euw1", "europe", "EUW"], ["eune", "eun1", "europe", "EUNE"], ["na", "na1", "americas", "NA"],
  ["kr", "kr", "asia", "KR"], ["br", "br1", "americas", "BR"], ["lan", "la1", "americas", "LAN"],
  ["las", "la2", "americas", "LAS"], ["oce", "oc1", "sea", "OCE"], ["tr", "tr1", "europe", "TR"],
  ["ru", "ru", "europe", "RU"], ["jp", "jp1", "asia", "JP"], ["me", "me1", "europe", "ME"],
  ["sea", "sg2", "sea", "SEA"], ["tw", "tw2", "sea", "TW"], ["vn", "vn2", "sea", "VN"],
] as const;
export type Region = (typeof REGIONS)[number][0];
export const regionInfo = (r: string) => {
  const x = REGIONS.find((x) => x[0] === r);
  return x && { slug: x[0], platform: x[1], cluster: x[2], label: x[3] };
};

/** URL form is "Name-TAG" (tags never contain "-"). Also accepts "Name#TAG". */
export function parseRiotId(raw: string): { name: string; tag: string } | null {
  const s = raw.trim();
  const i = Math.max(s.lastIndexOf("#"), s.lastIndexOf("-"));
  if (i <= 0 || i === s.length - 1) return null;
  const name = s.slice(0, i).trim(), tag = s.slice(i + 1).trim();
  if (name.length < 3 || name.length > 16 || tag.length < 2 || tag.length > 5) return null;
  return { name, tag };
}
export const riotIdSlug = (name: string, tag: string) => encodeURIComponent(`${name}-${tag}`);
