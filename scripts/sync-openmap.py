"""Refreshes public/openmap/ from Open GTA 6 Map (https://github.com/fbritoferreira/gta6, CC BY 4.0).

Changes made to the data: fields we do not use are dropped, coordinates are rounded to two decimals, and every
location is filed under one of the wiki's own categories (`c`), which split the source's kinds by type and name
(card set, kind of shop, gang, race series...). Category names are ours, in English and Portuguese.

Run: python3 scripts/sync-openmap.py"""
import json, re, unicodedata, urllib.request

RAW = "https://raw.githubusercontent.com/fbritoferreira/gta6/main/public"
OUT = "public/openmap"

def get(path):
    req = urllib.request.Request(f"{RAW}/{path}", headers={"User-Agent": "leonida-wiki-sync/1.0"})
    return json.load(urllib.request.urlopen(req))

def slug(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")

pins = set(get("icons/pins/index.json"))
kinds = {k["key"]: k for k in get("data/categories.json")["kinds"]}
locs = get("data/locations.json")
labels = get("data/labels.json")
removed = {r["id"] for r in get("data/removed.json")}

# ---------- the wiki's categories ----------
# section, group -> (English, Portuguese)
SECTIONS = [("locations", "Locations", "Locais"), ("collections", "Collections", "Coleções"), ("activities", "Activities", "Atividades")]
GROUPS = {
    "poi": ("locations", "Points of interest", "Pontos de interesse"),
    "robberies": ("locations", "Robberies", "Assaltos"),
    "vehicles": ("locations", "Vehicles", "Veículos"),
    "style": ("locations", "Style", "Estilo"),
    "food": ("locations", "Food & drink", "Comida e bebida"),
    "exploration": ("collections", "Exploration", "Exploração"),
    "treasures": ("collections", "Kenton's treasures", "Tesouros do Kenton"),
    "cards": ("collections", "Collectible cards", "Cartas colecionáveis"),
    "waink": ("collections", "WAiNK locations", "Locais do WAiNK"),
    "ahol": ("collections", "Ahol street art", "Arte de rua Ahol"),
    "sports": ("activities", "Sports", "Esportes"),
    "pastimes": ("activities", "Activities", "Atividades"),
    "stunts": ("activities", "Stunts", "Acrobacias"),
    "racing": ("activities", "Racing", "Corridas"),
    "illegal": ("activities", "Illegal operations", "Operações ilegais"),
}
# key: (group, English, Portuguese, pin, colour or source kind for the colour, legacy kind it answers to in links)
CATS = {
    "atm": ("poi", "ATM", "Caixa (ATM)", "atm", "shop", ""),
    "gym": ("poi", "Gym", "Academia", "gym", "leisure", ""),
    "club": ("poi", "Club", "Balada", "nightclub", "food", ""),
    "ammu": ("poi", "Ammu-Nation", "Ammu-Nation", "ammu-nation", "#ffb3a7", ""),
    "safehouse": ("poi", "Safehouse", "Esconderijo", "safehouse", "safehouse", "safehouse"),
    "police": ("poi", "Police station", "Delegacia", "police-station", "civic", ""),
    "fire": ("poi", "Fire station", "Bombeiros", "fire-station", "#ff8a65", ""),
    "hospital": ("poi", "Hospital", "Hospital", "hospital", "#f48fb1", ""),
    "landmark": ("poi", "Landmark", "Marco", "landmark", "building", ""),
    "town": ("poi", "City or town", "Cidade", "landmark", "#cfd8dc", ""),
    "helipad": ("poi", "Helipad", "Heliponto", "", "#90caf9", ""),
    "cinema": ("poi", "Cinema", "Cinema", "cinema", "#ce93d8", ""),
    "carmeet": ("poi", "Car meet", "Encontro", "", "#ffcc80", ""),

    "bank": ("robberies", "Bank", "Banco", "bank", "bank", "bank"),
    "payday": ("robberies", "Payday loans", "Financeira", "payday-loan", "payday", "payday"),
    "smash": ("robberies", "Smash 'n' grab", "Quebra-vitrine", "smash-n-grab", "smash", "smash"),
    "fence": ("robberies", "Fence", "Receptador", "fence", "fence", "fence"),
    "towatm": ("robberies", "ATM (towable)", "Caixa rebocável", "towable-atm", "towatm", ""),
    "convenience": ("robberies", "Convenience store", "Conveniência", "convenience-store", "store", "store"),
    "liquor": ("robberies", "Liquor store", "Loja de bebidas", "liquor-store", "#ffab91", "store"),
    "safe": ("robberies", "Safe", "Cofre", "safe", "safe", ""),
    "kitty": ("robberies", "Kitty Litter lab", "Lab Kitty Litter", "", "#b39ddb", ""),

    "spray": ("vehicles", "Pay 'n' Spray", "Pay 'n' Spray", "pay-n-spray", "#ffab91", "fence"),
    "mod": ("vehicles", "Mod shop", "Tuning", "", "#80deea", ""),
    "gas": ("vehicles", "Gas station", "Posto", "gas-station", "#a5d6a7", ""),
    "carwash": ("vehicles", "Car wash", "Lava-rápido", "car-wash", "#81d4fa", ""),
    "ev": ("vehicles", "Electric charger", "Carregador", "ev-charger", "#e6ee9c", ""),
    "bus": ("vehicles", "Bus stop", "Ônibus", "bus-stop", "transport", ""),
    "station": ("vehicles", "Train station", "Trem", "public-transport", "#b0bec5", ""),
    "ferry": ("vehicles", "Ferry terminal", "Balsa", "public-transport", "#80cbc4", ""),
    "marina": ("vehicles", "Marina", "Marina", "marina", "#4fc3f7", ""),
    "airport": ("vehicles", "Airport", "Aeroporto", "public-transport", "#b39ddb", ""),
    "rental": ("vehicles", "Rental vehicle", "Aluguel", "vehicle-rental", "#ffe082", ""),
    "garage": ("vehicles", "Garage", "Garagem", "garage", "#80cbc4", "safehouse"),
    "standout": ("vehicles", "Standout vehicle", "Destaque", "standout-vehicle", "vehicle", "vehicle"),
    "randy": ("vehicles", "Randy vehicle", "Carro do Randy", "vehicle-request", "#ffd54f", "vehicle"),
    "moses": ("vehicles", "Moses vehicle", "Carro do Moses", "vehicle-request", "#ffb74d", "vehicle"),
    "request": ("vehicles", "Vehicle request", "Encomenda", "vehicle-request", "#ffe082", "vehicle"),
    "wyman": ("vehicles", "Wyman's untowables", "Carros do Wyman", "", "#ef9a9a", ""),
    "spawn": ("vehicles", "Vehicle spawn", "Veículo fixo", "vehicle-spawn", "#fff59d", "vehicle"),

    "clothes": ("style", "Clothes shop", "Roupas", "clothing", "#f8bbd0", ""),
    "shoes": ("style", "Footwear", "Calçados", "footwear", "#ffccbc", ""),
    "hair": ("style", "Hair & beauty", "Cabelo", "haircut", "#e1bee7", ""),
    "tattoo": ("style", "Tattoos", "Tatuagens", "tattoo", "#d1c4e9", ""),
    "electronics": ("style", "Electronics", "Eletrônicos", "electronics", "#b3e5fc", ""),
    "comics": ("style", "Comics", "Quadrinhos", "magazine", "#fff9c4", ""),
    "stylemag": ("style", "Style magazine", "Rev. de estilo", "magazine", "#f8bbd0", ""),
    "watch": ("style", "Watch", "Relógio", "", "#ffe082", ""),

    "cafe": ("food", "Cafes & takeout", "Cafés e lanches", "", "#ffcc80", ""),
    "bar": ("food", "Bar", "Bar", "bar", "#b3e5fc", ""),
    "street": ("food", "Street food", "Comida de rua", "street-food", "food", ""),
    "restaurant": ("food", "Restaurant", "Restaurante", "", "#ffab91", ""),

    "meteorite": ("exploration", "Meteorite", "Meteorito", "meteorite", "meteorite", "meteorite"),
    "bookswap": ("exploration", "Book swap", "Troca de livro", "book-swap", "bookswap", "bookswap"),
    "uweapon": ("exploration", "Unique weapon variant", "Arma única", "weapon-spawn", "#ffb74d", "weapon"),
    "flamingo": ("exploration", "Cocaine flamingo", "Flamingo", "", "flamingo", "flamingo"),
    "magazine": ("exploration", "Magazine", "Revista", "magazine", "magazine", "magazine"),
    "playlist": ("exploration", "Unique playlist", "Playlist", "playlist", "playlist", "playlist"),
    "mural": ("exploration", "1010 mural", "Mural 1010", "mural", "mural", "mural"),
    "package": ("exploration", "Hidden package", "Pacote", "hidden-package", "package", "package"),
    "bottle": ("exploration", "Message in a bottle", "Garrafa", "message-bottle", "bottle", "bottle"),
    "lootbox": ("exploration", "Yellow loot box", "Caixa amarela", "", "#fdd835", ""),
    "scoop": ("exploration", "SCOOP container", "SCOOP", "", "#ffb300", ""),
    "wpickup": ("exploration", "Weapon pickup", "Arma solta", "weapon-spawn", "weapon", "weapon"),
    "easter": ("exploration", "Easter egg", "Easter egg", "", "#ce93d8", ""),

    "doubloon": ("treasures", "Gold doubloon", "Dobrão", "treasure", "#ffd54f", "treasure"),
    "shipwreck": ("treasures", "Shipwreck", "Naufrágio", "", "#90caf9", "treasure"),
    "treasure": ("treasures", "Treasure", "Tesouro", "treasure", "treasure", "treasure"),

    "waink-landmark": ("waink", "Landmark", "Marco", "waink-landmark", "waink", "waink"),
    "waink-curiosity": ("waink", "Curiosity", "Curiosidade", "waink-curiosity", "waink", "waink"),
    "waink-sculpture": ("waink", "Sculpture", "Escultura", "waink-sculpture", "waink", "waink"),
    "waink-noflusher": ("waink", "NoFlusher tag", "NoFlusher", "", "waink", "waink"),

    "hoop": ("sports", "Basketball hoop", "Basquete", "basketball", "hoop", "hoop"),
    "golf": ("sports", "Golf course", "Golfe", "golf", "#a5d6a7", ""),
    "minigolf": ("sports", "Mini-golf course", "Minigolfe", "mini-golf", "#c5e1a5", "arcade"),
    "pool": ("sports", "Pool table", "Sinuca", "pool", "#80cbc4", "arcade"),
    "meditation": ("sports", "Meditation spot", "Meditação", "", "meditation", "meditation"),

    "range": ("pastimes", "Shooting range", "Tiro", "shooting-range", "range", "range"),
    "arcade": ("pastimes", "Arcade machine", "Fliperama", "arcade", "arcade", "arcade"),
    "fishing": ("pastimes", "Fishing hotspot", "Pesca", "fishing", "fishing", "fishing"),
    "hunting": ("pastimes", "Hunting", "Caça", "hunting", "hunting", "hunting"),
    "event": ("pastimes", "Random event", "Evento", "random-event", "event", "event"),

    "stunt": ("stunts", "Stunt jump", "Salto", "stunt-jump", "stunt", "stunt"),
    "basejump": ("stunts", "BASE jump", "Salto BASE", "base-jump", "basejump", "basejump"),
    "parachute": ("stunts", "Parachuting", "Paraquedismo", "base-jump", "#b2dfdb", "basejump"),
    "knife": ("stunts", "Knife flight", "Voo de lado", "knife-flight", "knife", "knife"),
    "bridge": ("stunts", "Under the bridge", "Sob a ponte", "under-the-bridge", "bridge", "bridge"),

    "drone": ("racing", "Top Fun drones", "Drones Top Fun", "drone-race", "drone", "drone"),
    "gang-compound": ("illegal", "Gang compound", "Base de gangue", "gang-operation", "#ef5350", "gang"),
}
CARD_NAMES = {"Americas Next Top Hooker": "America's Next Top Hooker", "Vice City Club De Futbol": "Vice City Club de Fútbol", "Jack Of Hearts": "Jack of Hearts",
              "Nine1nine": "Nine1Nine", "Right Wing": "Right Wing: America's Hero", "Ed Comics": "Ed Comics Universe", "Legends Of Ratface": "The Legends of Ratface"}
RACES = ["Thrillbilly Mud Club", "Animal Crackers", "Hit 'N' Run VC", "Boone Speedway", "Ambrosia Raceway", "Gellhorn Raceway"]
AHOL = [("armchair", "Armchair", "Poltrona"), ("mattress", "Mattress", "Colchão"), ("fridge", "Fridge", "Geladeira"), ("pallet", "Pallet", "Palete"), ("palette", "Pallet", "Palete"),
        ("tire", "Tire", "Pneu"), ("wheel", "Wheel", "Roda"), ("rim", "Wheel", "Roda"), ("chair", "Chair", "Cadeira"), ("cone", "Cone", "Cone"), ("bucket", "Bucket", "Balde"),
        ("container", "Container", "Contêiner"), ("tv", "TV", "TV")]
SHOP = {"ATM": "atm", "Ammu-Nation": "ammu", "Mod shop": "mod", "Gas station": "gas", "Car wash": "carwash", "EV charger": "ev", "Vehicle rental": "rental",
        "Clothes shop": "clothes", "Shoe shop": "shoes", "Hair salon": "hair", "Tattoo parlour": "tattoo", "Electronics": "electronics", "Comics": "comics"}
TRANSPORT = {"Bus stop": "bus", "Station": "station", "Ferry": "ferry", "Marina": "marina", "Airport": "airport"}

def dynamic(key, group, en, pt, pin, colour, alias):
    CATS.setdefault(key, (group, en, pt, pin, colour, alias))
    return key

def categorize(l):
    k, t, n = l["kind"], l["type"], l["name"].lower()
    tl = t.lower()
    if tl == "cocaine flamingo" or n.startswith("cocaine flamingo"): return "flamingo"
    if n.startswith("gold doubloon"): return "doubloon"
    if n.startswith("shipwreck") and k in ("package", "treasure", "other"): return "shipwreck"
    if tl == "waink noflusher": return "waink-noflusher"
    if tl == "easter egg" or n.startswith("easter egg"): return "easter"
    if tl == "yellow loot box": return "lootbox"
    if tl == "scoop container": return "scoop"
    if tl == "unique weapon": return "uweapon"
    if tl == "luxury watch": return "watch"
    if tl == "style magazine": return "stylemag"
    if tl == "kitty litter lab": return "kitty"
    if tl == "wyman car": return "wyman"
    if tl == "helipad": return "helipad"
    if tl == "car meet": return "carmeet"
    if tl == "cafe takeout" or t == "Café and takeout": return "cafe"
    if tl == "vehicle request": return "randy" if "randy" in n else "moses" if "moses" in n else "request"
    if k == "card":
        base = re.sub(r"\s*card$", "", t, flags=re.I)
        if base.lower() == "collectible": return dynamic("card-other", "cards", "Other cards", "Outras cartas", "collectible-card", "card", "card")
        name = CARD_NAMES.get(base, base)
        return dynamic("card-" + slug(base), "cards", name, name, "collectible-card", "card", "card")
    if k == "waink": return {"WAiNK landmark": "waink-landmark", "WAiNK sculpture": "waink-sculpture"}.get(t, "waink-curiosity")
    if k == "streetart":
        what = l["name"].split(":", 1)[1].lower() if ":" in l["name"] else ""
        for word, en, pt in AHOL:
            if re.search(r"\b" + word, what): return dynamic("ahol-" + slug(en), "ahol", en, pt, "ahol-street-art", "streetart", "streetart")
        return dynamic("ahol-other", "ahol", "Other pieces", "Outras peças", "ahol-street-art", "streetart", "streetart")
    if k == "race":
        for r in RACES:
            if r.lower() in n: return dynamic("race-" + slug(r), "racing", r, r, "race", "race", "race")
        return dynamic("race-other", "racing", "Other races", "Outras corridas", "race", "race", "race")
    if k == "gang":
        if "compound" in tl: return "gang-compound"
        m = re.search(r"Gang: ([^;]+)", l.get("description") or "")
        g = m.group(1).strip() if m else ""
        if not g: return dynamic("gang-other", "illegal", "Gang operation", "Outras gangues", "gang-operation", "gang", "gang")
        if g == "Independent": return dynamic("gang-independent", "illegal", "Criminals", "Independentes", "gang-operation", "gang", "gang")
        return dynamic("gang-" + slug(g), "illegal", g, g, "gang-operation", "gang", "gang")
    if k == "shop": return SHOP.get(t, "clothes")
    if k == "transport": return TRANSPORT.get(t, "station")
    if k == "food": return {"Street food": "street", "Bar": "bar", "Nightclub": "club", "Food and drink": "restaurant"}.get(t, "cafe")
    if k == "civic": return {"Police station": "police", "Fire station": "fire", "Hospital": "hospital"}.get(t, "police")
    if k == "leisure": return {"Gym": "gym", "Golf": "golf", "Cinema": "cinema"}.get(t, "gym")
    if k == "building": return "town" if "city" in tl else "landmark"
    if k == "arcade": return {"Pool": "pool", "Mini golf": "minigolf"}.get(t, "arcade")
    if k == "bank": return "atm" if t == "ATM" else "bank"
    if k == "store": return "liquor" if "liquor" in tl else "convenience"
    if k == "fence": return "spray" if "spray" in tl else "fence"
    if k == "safehouse": return "garage" if t == "Garage" else "safehouse"
    if k == "vehicle": return "spawn" if "spawn" in tl else "standout"
    if k == "weapon": return "wpickup"
    if k == "basejump": return "parachute" if "parachut" in tl else "basejump"
    if k in CATS: return k  # kinds that are one category: meteorite, magazine, hoop, stunt, drone...
    if k == "other": return "easter"
    raise SystemExit(f"no category for {l['id']} ({k} / {t})")

rows, count = [], {}
for l in locs:
    if l["id"] in removed: continue
    c = categorize(l)
    count[c] = count.get(c, 0) + 1
    row = {"id": l["id"], "c": c, "x": round(l["x"], 2), "y": round(l["y"], 2), "n": l["name"]}
    pin = re.sub(r"-\d+$", "", l["id"])
    if pin in pins and pin != CATS[c][3]: row["p"] = pin
    if l.get("description"): row["d"] = l["description"]
    if l.get("screenshot"): row["s"] = l["screenshot"]
    if l.get("area"): row["a"] = l["area"]
    rows.append(row)

def colour(c):
    return c if c.startswith("#") else kinds[c]["colour"]

sections = []
for skey, sen, spt in SECTIONS:
    groups = []
    for gkey, (gsec, gen, gpt) in GROUPS.items():
        if gsec != skey: continue
        cats = []
        for ckey, (cg, en, pt, pin, col, alias) in CATS.items():
            if cg != gkey or not count.get(ckey): continue
            cat = {"key": ckey, "en": en, "pt": pt, "colour": colour(col)}
            if pin in pins: cat["pin"] = pin
            if alias: cat["alias"] = alias
            cats.append(cat)
        if gkey in ("cards", "ahol", "racing", "illegal"):  # the ones built from the data: biggest first, leftovers last
            cats.sort(key=lambda c: (c["key"].endswith("-other"), c["key"] in ("drone", "gang-compound"), -count[c["key"]]))
        if cats: groups.append({"key": gkey, "en": gen, "pt": gpt, "cats": cats})
    sections.append({"key": skey, "en": sen, "pt": spt, "groups": groups})

dump = dict(ensure_ascii=False, separators=(",", ":"))
json.dump(rows, open(f"{OUT}/locations.json", "w"), **dump)
json.dump({"sections": sections}, open(f"{OUT}/categories.json", "w"), **dump)
json.dump([{"name": d["name"], "x": d["x"], "y": d["y"]} for d in labels], open(f"{OUT}/districts.json", "w"), **dump)
json.dump({c: n for c, n in sorted(count.items())}, open(f"{OUT}/counts.json", "w"), **dump)
open(f"{OUT}/CREDITS.md", "w").write(
    "# Map data\n\nMap data from [Open GTA 6 Map](https://github.com/fbritoferreira/gta6) (fbritoferreira), "
    "licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).\n\n"
    "Changes: unused fields were dropped, coordinates were rounded, and each location was filed under one of the wiki's own "
    "categories (`c`), which split the source's kinds by type and name. Category names in `categories.json` are the wiki's. "
    "Refresh with `python3 scripts/sync-openmap.py`.\n")
print(len(rows), "locations in", len(count), "categories;", len(labels), "districts")
for s in sections:
    for g in s["groups"]:
        print(f"  {s['en']} / {g['en']}: " + ", ".join(f"{c['en']} {count[c['key']]}" for c in g["cats"]))
