"""Refreshes public/openmap/ from Open GTA 6 Map (https://github.com/fbritoferreira/gta6, CC BY 4.0).
Changes made to the data: fields we do not use are dropped and each location gets a `pin` (its icon type).
Run: python3 scripts/sync-openmap.py"""
import json, re, urllib.request

BASE = "https://fbritoferreira.github.io/gta6"
OUT = "public/openmap"

def get(path):
    req = urllib.request.Request(f"{BASE}/{path}", headers={"User-Agent": "leonida-wiki-sync/1.0"})
    return json.load(urllib.request.urlopen(req))

assets = get("assets.json")
pins = set(assets["pins"]["types"])
cats = get("data/categories.json")
locs = get("data/locations.json")
districts = get("data/districts.json")

# kinds whose ids do not carry the icon name
KIND_PIN = {"card": "collectible-card", "magazine": "magazine", "gang": "gang-operation", "basejump": "base-jump", "building": "landmark", "food": "street-food"}

out = []
for l in locs:
    pin = re.sub(r"-\d+$", "", l["id"])
    row = {"id": l["id"], "k": l["kind"], "x": l["x"], "y": l["y"], "n": l["name"], "t": l["type"]}
    if pin not in pins: pin = KIND_PIN.get(l["kind"], "")
    if pin in pins: row["p"] = pin
    if l.get("description"): row["d"] = l["description"]
    if l.get("screenshot"): row["s"] = l["screenshot"]
    if l.get("area"): row["a"] = l["area"]
    out.append(row)

json.dump(out, open(f"{OUT}/locations.json", "w"), ensure_ascii=False, separators=(",", ":"))
json.dump({"groups": cats["groups"], "kinds": [{"key": k["key"], "name": k["name"], "colour": k["colour"], "group": k["group"]} for k in cats["kinds"]]},
          open(f"{OUT}/categories.json", "w"), ensure_ascii=False, separators=(",", ":"))
json.dump([{"name": d["name"], "x": d["x"], "y": d["y"]} for d in districts], open(f"{OUT}/districts.json", "w"), ensure_ascii=False, separators=(",", ":"))
open(f"{OUT}/CREDITS.md", "w").write(
    "# Map data\n\nMap data from [Open GTA 6 Map](https://github.com/fbritoferreira/gta6) (fbritoferreira), "
    "licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).\n\n"
    "Changes: unused fields were dropped and each location got a `pin` field with its icon type. "
    "Refresh with `python3 scripts/sync-openmap.py`.\n")
print(len(out), "locations,", sum(1 for r in out if "p" in r), "with pin;", len(districts), "districts")
