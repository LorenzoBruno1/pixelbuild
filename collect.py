"""Collect the last ranked games of the top Challenger players of one platform.

Usage: python3 collect.py [platform] [players] [games]
       python3 collect.py euw1 100 100
Raw match + timeline JSON land in data/raw/<platform>/<match_id>.json.gz (resumable: existing files are skipped).
"""
import gzip, json, os, sys, time, urllib.error, urllib.request

ROUTING = {"euw1": "europe", "eun1": "europe", "tr1": "europe", "ru": "europe", "me1": "europe",
           "na1": "americas", "br1": "americas", "la1": "americas", "la2": "americas",
           "kr": "asia", "jp1": "asia", "oc1": "sea", "sg2": "sea", "tw2": "sea", "vn2": "sea"}

KEY = os.environ.get("RIOT_API_KEY") or dict(
    l.strip().split("=", 1) for l in open(os.path.join(os.path.dirname(__file__), ".env")) if "=" in l
)["RIOT_API_KEY"]


def get(host, path):
    # shortcut: fixed 1.25s spacing fits the dev key (100 req / 2 min); upgrade to a token bucket with a production key
    while True:
        time.sleep(1.25)
        req = urllib.request.Request(f"https://{host}.api.riotgames.com{path}", headers={"X-Riot-Token": KEY, "User-Agent": "build-collector/0.1"})
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code == 429 or e.code >= 500:
                wait = int(e.headers.get("Retry-After", 10))
                print(f"  {e.code} on {path}, retry in {wait}s")
                time.sleep(wait)
                continue
            if e.code == 404:
                return None
            raise SystemExit(f"{e.code} on {path}: {e.read().decode()[:200]}")


def main(platform="euw1", players=100, games=100):
    region = ROUTING[platform]
    out = os.path.join("data", "raw", platform)
    os.makedirs(out, exist_ok=True)

    league = get(platform, "/lol/league/v4/challengerleagues/by-queue/RANKED_SOLO_5x5")
    top = sorted(league["entries"], key=lambda e: -e["leaguePoints"])[:players]
    json.dump(top, open(os.path.join(out, "_players.json"), "w"))
    print(f"{len(top)} players on {platform}")

    for i, p in enumerate(top, 1):
        ids = get(region, f"/lol/match/v5/matches/by-puuid/{p['puuid']}/ids?queue=420&start=0&count={games}") or []
        todo = [m for m in ids if not os.path.exists(os.path.join(out, f"{m}.json.gz"))]
        print(f"[{i}/{len(top)}] {p['leaguePoints']} LP: {len(ids)} games, {len(todo)} new")
        for m in todo:
            match = get(region, f"/lol/match/v5/matches/{m}")
            timeline = get(region, f"/lol/match/v5/matches/{m}/timeline")
            if match and timeline:
                tmp = os.path.join(out, f"{m}.json.gz.tmp")
                with gzip.open(tmp, "wt") as f:
                    json.dump({"match": match, "timeline": timeline}, f)
                os.replace(tmp, tmp[:-4])  # atomic: a killed run never leaves a half file


if __name__ == "__main__":
    a = sys.argv[1:]
    main(a[0] if a else "euw1", int(a[1]) if len(a) > 1 else 100, int(a[2]) if len(a) > 2 else 100)
