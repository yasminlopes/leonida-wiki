import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import maplibregl, { type GeoJSONSource, type Map as MLMap, type MapMouseEvent } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { type Lang } from "../content";
import { store, useLang } from "../lib";
import { ANCHORS } from "./anchors";
import "./map.css";

// Base map, pins, photos and locations come from Open GTA 6 Map (fbritoferreira), CC BY 4.0.
const OPEN = "https://fbritoferreira.github.io/gta6";
const OPEN_REPO = "https://github.com/fbritoferreira/gta6";
const PINS = OPEN + "/icons/pins/";
// photos are read from the repository itself, the same place the locations are synced from
const SHOTS = "https://raw.githubusercontent.com/fbritoferreira/gta6/main/public/";
const SIZE = 1024; // the map is a 1024-unit square; y grows downwards

type Loc = { id: string; c: string; x: number; y: number; n: string; p?: string; d?: string; s?: string; a?: string };
type Cat = { key: string; en: string; pt: string; colour: string; pin?: string; alias?: string };
type Group = { key: string; en: string; pt: string; cats: Cat[] };
type Section = { key: string; en: string; pt: string; groups: Group[] };
type District = { name: string; x: number; y: number };
type Pin = { id: string; x: number; y: number; name: string };

// The square sits on one sixteenth of the Mercator world (from 1/4 to 1/2 on both axes), so there is
// room to drag it out from under the panels, and its tiles still line up with MapLibre's tile grid.
const OFF = 0.25, SPAN = 0.25;
/** Map units to the lng/lat MapLibre works in. */
const toLngLat = (x: number, y: number): [number, number] => {
  const wx = OFF + (x / SIZE) * SPAN, wy = OFF + (y / SIZE) * SPAN;
  return [wx * 360 - 180, (Math.atan(Math.sinh(Math.PI * (1 - 2 * wy))) * 180) / Math.PI];
};
const fromLngLat = (lng: number, lat: number) => ({
  x: (((lng + 180) / 360 - OFF) / SPAN) * SIZE,
  y: (((1 - Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) / Math.PI) / 2 - OFF) / SPAN) * SIZE,
});
const SQUARE: [number, number, number, number] = [...toLngLat(0, SIZE), ...toLngLat(SIZE, 0)];

const MINE: Cat = { key: "mine", en: "My markers", pt: "Meus marcadores", colour: "#ffc2d0" };
/** Sections whose points count towards the progress bar. */
const TRACKED = new Set(["collections", "activities"]);

/** A pin for categories the source has no drawing for: the same badge-with-tail shape, with the category's initials. */
function drawPin(colour: string, label: string): ImageData {
  const cv = document.createElement("canvas");
  cv.width = 56; cv.height = 64;
  const g = cv.getContext("2d")!;
  g.beginPath(); g.moveTo(20, 46); g.lineTo(28, 62); g.lineTo(36, 46); g.closePath();
  g.fillStyle = "#1b1420"; g.fill();
  g.beginPath(); g.roundRect(5, 3, 46, 46, 12);
  g.fillStyle = "#1b1420"; g.fill();
  g.lineWidth = 3.5; g.strokeStyle = colour; g.stroke();
  g.fillStyle = colour; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = `700 ${label.length > 1 ? 21 : 26}px Oswald, "Arial Narrow", sans-serif`;
  g.fillText(label, 28, 27.5);
  return g.getImageData(0, 0, 56, 64);
}
const initials = (name: string) => {
  const w = name.replace(/[^\p{L}\p{N} ]/gu, " ").trim().split(/\s+/);
  return (w.length > 1 ? w[0][0] + w[1][0] : w[0].slice(0, 2)).toUpperCase();
};

function Glyph({ d }: { d: string }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;
}
const UI = {
  search: "M10 3a7 7 0 0 1 5.6 11.2l5.1 5.1-1.4 1.4-5.1-5.1A7 7 0 1 1 10 3zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z",
  pencil: "M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zM20.7 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",
  full: "M4 4h6v2H6v4H4V4zm10 0h6v6h-2V6h-4V4zM4 14h2v4h4v2H4v-6zm14 0h2v6h-6v-2h4v-4z",
  plus: "M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z",
  minus: "M5 11h14v2H5z",
  left: "M15.4 7.4 14 6l-6 6 6 6 1.4-1.4L10.8 12z",
  right: "M8.6 7.4 10 6l6 6-6 6-1.4-1.4 4.6-4.6z",
};

/** The wiki's own interactive map: every collectible, activity, robbery and place, with progress saved in the browser. */
export default function OpenMap({ setLang }: { setLang: (l: Lang) => void }) {
  const lang = useLang();
  const pt = lang === "pt";
  const boxRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MLMap | null>(null);
  const [ready, setReady] = useState(false);
  const [locs, setLocs] = useState<Loc[]>([]);
  const [sections, setSections] = useState<Section[]>([]);
  const [districts, setDistricts] = useState<District[]>([]);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState<Set<string>>(new Set());
  const [shut, setShut] = useState<Set<string>>(new Set()); // collapsed sections of the panel
  const [remember, setRemember] = useState(() => store.get<boolean>("leonida-remember", true));
  const [hideFound, setHideFound] = useState(false);
  const [night, setNight] = useState(false);
  const [leftOpen, setLeftOpen] = useState(() => window.innerWidth > 760);
  const [rightOpen, setRightOpen] = useState(() => window.innerWidth > 1100);
  const [found, setFound] = useState(() => new Set(store.get<string[]>("leonida-found", [])));
  const [pins, setPins] = useState<Pin[]>(() => store.get<Pin[]>("leonida-pins2", []));
  const [sel, setSel] = useState<string | null>(null);
  const [selPx, setSelPx] = useState<{ x: number; y: number } | null>(null);
  const [copied, setCopied] = useState(false);
  const [adding, setAdding] = useState(false);
  const [q, setQ] = useState("");
  const addingRef = useRef(adding);
  const pinsLen = useRef(pins.length);
  const ptRef = useRef(pt);
  const catRef = useRef<Record<string, Cat>>({});
  addingRef.current = adding;
  pinsLen.current = pins.length;
  ptRef.current = pt;

  useEffect(() => store.set("leonida-found", [...found]), [found]);
  useEffect(() => store.set("leonida-pins2", pins), [pins]);
  useEffect(() => store.set("leonida-remember", remember), [remember]);
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);

  // ---------- data ----------
  const cats = useMemo(() => sections.flatMap((s) => s.groups.flatMap((g) => g.cats)), [sections]);
  const catOf = useMemo(() => { const m: Record<string, Cat> = { mine: MINE }; for (const c of cats) m[c.key] = c; return m; }, [cats]);
  catRef.current = catOf;
  /** Categories a "kind:a,b" link asks for: a token is a category, a group, a section, or one of the older kind names. */
  const resolve = useCallback((tokens: string[], secs: Section[]) => {
    const out: string[] = [];
    for (const s of secs) for (const g of s.groups) for (const c of g.cats) {
      if (tokens.some((t) => t === c.key || t === c.alias || t === g.key || t === s.key)) out.push(c.key);
    }
    return out;
  }, []);
  // what the page was asked to show: a shared point (?p=id) or a link from a wiki page
  const focusRef = useRef<string | null | undefined>(undefined);
  if (focusRef.current === undefined) {
    focusRef.current = new URLSearchParams(location.search).get("p") || store.get<string | null>("leonida-focus", null);
    if (store.get<string | null>("leonida-focus", null)) store.set("leonida-focus", null);
  }

  // what a wiki link turned on is not what the reader chose: it is only kept once they change it themselves
  const fromLink = useRef(false);
  useEffect(() => {
    const base = import.meta.env.BASE_URL + "openmap/";
    Promise.all(["locations", "categories", "districts"].map((f) => fetch(base + f + ".json").then((r) => { if (!r.ok) throw new Error(f); return r.json(); })))
      .then((got) => {
        const [l, c, d] = got as [Loc[], { sections: Section[] }, District[]];
        setLocs(l); setSections(c.sections); setDistricts(d);
        const focus = focusRef.current;
        const asked = focus?.startsWith("kind:") ? resolve(focus.slice(5).split(","), c.sections) : [];
        const saved = store.get<string[] | null>("leonida-cats", null);
        // a link wins; then what was on last time; then the collectibles
        if (asked.length) { fromLink.current = true; setActive(new Set(asked)); }
        else if (store.get<boolean>("leonida-remember", true) && saved) setActive(new Set(saved));
        else setActive(new Set(resolve(["collections"], c.sections)));
      })
      .catch(() => setFailed(true));
  }, [resolve]);
  useEffect(() => {
    if (!sections.length) return;
    if (fromLink.current) { fromLink.current = false; return; }
    if (remember) store.set("leonida-cats", [...active]);
  }, [active, remember, sections]);

  const all: Loc[] = useMemo(() => locs.concat(pins.map((p) => ({ id: p.id, c: "mine", x: p.x, y: p.y, n: p.name }))), [locs, pins]);
  const byId = useMemo(() => Object.fromEntries(all.map((m) => [m.id, m])), [all]);
  const countOf = useMemo(() => { const c: Record<string, number> = {}; for (const m of all) c[m.c] = (c[m.c] || 0) + 1; return c; }, [all]);
  const foundOf = useMemo(() => { const c: Record<string, number> = {}; for (const m of all) if (found.has(m.id)) c[m.c] = (c[m.c] || 0) + 1; return c; }, [all, found]);
  const progress = useMemo(() => sections.filter((s) => TRACKED.has(s.key)).map((s) => {
    const keys = s.groups.flatMap((g) => g.cats.map((c) => c.key));
    return { s, total: keys.reduce((n, k) => n + (countOf[k] || 0), 0), done: keys.reduce((n, k) => n + (foundOf[k] || 0), 0) };
  }), [sections, countOf, foundOf]);
  const total = progress.reduce((n, p) => n + p.total, 0), doneCount = progress.reduce((n, p) => n + p.done, 0);
  const name = (c: { en: string; pt: string }) => (pt ? c.pt : c.en);
  const num = (n: number) => n.toLocaleString(pt ? "pt-BR" : "en-US");

  // ---------- map ----------
  useEffect(() => {
    const map = new maplibregl.Map({
      container: boxRef.current!,
      style: {
        version: 8,
        sources: {
          // MapLibre tile zoom Z is the dataset's zoom Z-4 (it has 4x4 tiles at its zoom 0); see transformRequest
          day: { type: "raster", tiles: [OPEN + "/tiles/day/{z}/{x}/{y}.webp"], tileSize: 256, minzoom: 4, maxzoom: 9, bounds: SQUARE },
          night: { type: "raster", tiles: [OPEN + "/tiles/night/{z}/{x}/{y}.webp"], tileSize: 256, minzoom: 4, maxzoom: 9, bounds: SQUARE },
        },
        layers: [
          { id: "sea", type: "background", paint: { "background-color": "#015b8e" } },
          { id: "day", type: "raster", source: "day", paint: { "raster-fade-duration": 150 } },
          { id: "night", type: "raster", source: "night", layout: { visibility: "none" }, paint: { "raster-fade-duration": 150 } },
        ],
      },
      transformRequest: (url) => {
        const m = url.match(/\/tiles\/(day|night)\/(\d+)\/(\d+)\/(\d+)\.webp$/);
        if (!m) return { url };
        const z = Number(m[2]) - 4, off = 2 ** (z + 2); // the square starts a quarter of the way into the world
        return { url: `${OPEN}/tiles/${m[1]}/${z}/${z},${Number(m[4]) - off},${Number(m[3]) - off}.webp` };
      },
      attributionControl: false,
      dragRotate: false,
      pitchWithRotate: false,
      touchPitch: false,
      renderWorldCopies: false,
      minZoom: 3, // the source has no tiles below this
      maxZoom: 11,
      maxBounds: [toLngLat(-500, 1400), toLngLat(1500, -400)],
    });
    map.touchZoomRotate.disableRotation();
    map.keyboard.disableRotation();
    map.scrollZoom.setWheelZoomRate(1 / 150);
    mapRef.current = map;

    // Pins are made the first time a location needs them: "pin-<type>" is a drawing from the source,
    // "pin-~<category>" one we draw ourselves for a category the source has no drawing for.
    const asked = new Set<string>();
    map.on("styleimagemissing", (e) => {
      if (!e.id.startsWith("pin-") || asked.has(e.id)) return;
      asked.add(e.id);
      if (e.id.startsWith("pin-~")) {
        const c = catRef.current[e.id.slice(5)] ?? MINE;
        map.addImage(e.id, drawPin(c.colour, c.key === "mine" ? "★" : initials(c.en)), { pixelRatio: 2 });
        return;
      }
      map.loadImage(`${PINS}${e.id.slice(4)}.webp`).then((img) => { if (!map.hasImage(e.id)) map.addImage(e.id, img.data, { pixelRatio: 2 }); }).catch(() => {});
    });

    // points go in as soon as the style is ready, without waiting for the map tiles
    map.once("style.load", () => {
      map.addSource("pts", { type: "geojson", data: { type: "FeatureCollection", features: [] }, promoteId: "id" });
      const dim: maplibregl.ExpressionSpecification = ["case", ["boolean", ["feature-state", "found"], false], 0.35, 1];
      map.addLayer({
        id: "dots", type: "circle", source: "pts",
        paint: {
          "circle-radius": ["interpolate", ["linear"], ["zoom"], 4, 2.2, 8, 4, 10, 5],
          "circle-color": ["get", "c"], "circle-stroke-color": "#1b1420", "circle-stroke-width": 1, "circle-opacity": dim, "circle-stroke-opacity": dim,
        },
      });
      map.addLayer({
        id: "pins", type: "symbol", source: "pts", minzoom: 5.5,
        layout: {
          "icon-image": ["concat", "pin-", ["get", "p"]], "icon-anchor": "bottom",
          "icon-size": ["interpolate", ["linear"], ["zoom"], 5.5, 0.55, 7, 0.85, 9, 1.2, 11, 1.45],
          "icon-allow-overlap": true, "icon-ignore-placement": true,
        },
        paint: { "icon-opacity": dim },
      });
      setReady(true);
    });

    // district names grow with the zoom, as on a printed map
    const label = () => boxRef.current?.style.setProperty("--mg-label", Math.round(Math.min(46, Math.max(11, 11 + (map.getZoom() - 3.5) * 6.5))) + "px");
    map.on("zoom", label);
    label();

    map.on("click", (e: MapMouseEvent) => {
      const hit = map.queryRenderedFeatures([[e.point.x - 6, e.point.y - 6], [e.point.x + 6, e.point.y + 28]], { layers: ["pins", "dots"] })[0];
      if (hit) { setSel(String(hit.properties?.id)); return; }
      if (addingRef.current) {
        const { x, y } = fromLngLat(e.lngLat.lng, e.lngLat.lat);
        const id = "pin-" + Date.now();
        setPins((p) => p.concat({ id, x, y, name: (ptRef.current ? "Meu marcador " : "My marker ") + (pinsLen.current + 1) }));
        setActive((s) => new Set(s).add("mine"));
        setAdding(false);
        setSel(id);
        return;
      }
      setSel(null);
    });
    for (const layer of ["pins", "dots"]) {
      map.on("mouseenter", layer, () => { map.getCanvas().style.cursor = "pointer"; });
      map.on("mouseleave", layer, () => { map.getCanvas().style.cursor = ""; });
    }
    return () => { map.remove(); mapRef.current = null; };
  }, []);

  const padding = useCallback(() => {
    const narrow = window.innerWidth <= 760;
    if (narrow) return { top: 20, bottom: 70, left: 16, right: 16 };
    return { top: 30, bottom: 30, left: leftOpen ? 460 : 30, right: rightOpen ? 310 : 90 };
  }, [leftOpen, rightOpen]);

  // first view, once the map and the data are both there
  const placed = useRef(false);
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready || locs.length === 0 || placed.current) return;
    placed.current = true;
    const focus = focusRef.current;
    const anchor = focus ? ANCHORS[focus] : null;
    const one = focus ? locs.find((l) => l.id === focus) : null;
    if (one) { map.jumpTo({ center: toLngLat(one.x, one.y), zoom: 9.5 }); setActive((s) => new Set(s).add(one.c)); setSel(one.id); return; }
    if (anchor) { map.jumpTo({ center: toLngLat(anchor[0], anchor[1]), zoom: 8.3 }); return; }
    const asked = focus?.startsWith("kind:") ? new Set(resolve(focus.slice(5).split(","), sections)) : null;
    const set = asked?.size ? locs.filter((l) => asked.has(l.c)) : locs;
    const xs = set.map((l) => l.x), ys = set.map((l) => l.y);
    map.fitBounds([toLngLat(Math.min(...xs), Math.max(...ys)), toLngLat(Math.max(...xs), Math.min(...ys))], { padding: padding(), animate: false, maxZoom: 9 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, locs]);

  // district names, as labels pinned to the map
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    const labels = districts.map((d) => {
      const el = document.createElement("span");
      el.className = "mg-dlabel";
      el.textContent = d.name;
      return new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat(toLngLat(d.x, d.y)).addTo(map);
    });
    return () => labels.forEach((l) => l.remove());
  }, [districts, ready]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    (map.getSource("pts") as GeoJSONSource).setData({
      type: "FeatureCollection",
      features: all.map((m) => {
        const c = catOf[m.c];
        return {
          type: "Feature",
          properties: { id: m.id, k: m.c, c: c?.colour ?? "#fffafa", p: m.p ?? c?.pin ?? "~" + m.c },
          geometry: { type: "Point", coordinates: toLngLat(m.x, m.y) },
        };
      }),
    });
  }, [all, catOf, ready]);

  const stateDone = useRef(new Set<string>());
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    const f: maplibregl.ExpressionSpecification[] = [["in", ["get", "k"], ["literal", [...active]]]];
    if (hideFound) f.push(["!", ["in", ["get", "id"], ["literal", [...found]]]]);
    map.setFilter("dots", ["all", ...f]);
    map.setFilter("pins", ["all", ...f]);
    for (const id of stateDone.current) if (!found.has(id)) map.setFeatureState({ source: "pts", id }, { found: false });
    for (const id of found) map.setFeatureState({ source: "pts", id }, { found: true });
    stateDone.current = new Set(found);
  }, [active, hideFound, found, all, ready]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    map.setLayoutProperty("night", "visibility", night ? "visible" : "none");
    map.setLayoutProperty("day", "visibility", night ? "none" : "visible");
    map.setPaintProperty("sea", "background-color", night ? "#0b1d2c" : "#015b8e");
  }, [night, ready]);

  const selM = sel ? byId[sel] : undefined;
  useEffect(() => setCopied(false), [sel]);
  // bring a freshly opened point to where its card fits: clear of the panels, with room above it
  useEffect(() => {
    const map = mapRef.current;
    const m = sel ? byId[sel] : undefined;
    if (!map || !m || map.isMoving()) return; // a search result is already flying to its own spot
    const p = map.project(toLngLat(m.x, m.y));
    const box = map.getContainer().getBoundingClientRect();
    const pad = padding();
    const need = Math.min(480, box.height - 90);
    const tx = Math.min(Math.max(p.x, pad.left + 190), Math.max(pad.left + 190, box.width - pad.right - 190));
    const ty = Math.min(Math.max(p.y, need), box.height - 40);
    if (Math.abs(tx - p.x) > 2 || Math.abs(ty - p.y) > 2) map.panBy([p.x - tx, p.y - ty], { duration: 350 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sel]);
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selM) { setSelPx(null); return; }
    const place = () => { const p = map.project(toLngLat(selM.x, selM.y)); setSelPx({ x: p.x, y: p.y }); };
    place();
    map.on("move", place);
    return () => { map.off("move", place); };
  }, [selM]);

  const flyTo = (x: number, y: number, zoom: number, card = false) => {
    const map = mapRef.current;
    if (!map) return;
    // land the point below the middle of the free area, so its card fits above it
    const pad = padding();
    const down = card ? Math.max(0, Math.min(200, map.getContainer().clientHeight / 2 - 60)) : 0;
    map.flyTo({ center: toLngLat(x, y), zoom: Math.max(map.getZoom(), zoom), offset: [(pad.left - pad.right) / 2, down], speed: 1.6, essential: true });
  };
  const toggleSet = (setter: typeof setActive, id: string) =>
    setter((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const toggleMany = (keys: string[]) => setActive((s) => {
    const n = new Set(s); const allOn = keys.every((k) => n.has(k));
    for (const k of keys) { if (allOn) n.delete(k); else n.add(k); }
    return n;
  });
  const v = q.trim().toLowerCase();
  const results = v ? all.filter((m) => { const c = catOf[m.c]; return (m.n + " " + (c ? c.en + " " + c.pt : "") + " " + (m.a || "")).toLowerCase().includes(v); }).slice(0, 12) : [];
  const fullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else document.documentElement.requestFullscreen?.().catch(() => {});
  };
  const share = (id: string) => {
    const url = `${location.origin}${location.pathname}?p=${encodeURIComponent(id)}#map`;
    navigator.clipboard?.writeText(url).then(() => setCopied(true)).catch(() => {});
  };
  const icon = (c: Cat | undefined) => c?.pin
    ? <img className="mg-pinic" src={`${PINS}${c.pin}.webp`} alt="" loading="lazy" />
    : <span className="mg-ic" style={{ background: c?.colour }} />;
  const allKeys = cats.map((c) => c.key).concat(pins.length ? ["mine"] : []);
  const selCat = selM ? catOf[selM.c] : undefined;

  return (
    <div className={"mg" + (night ? " night" : "")}>
      <div ref={boxRef} className={"mg-view" + (adding ? " adding" : "")} />

      {selM && selPx && active.has(selM.c) && (
        <div className="mg-popwrap" style={{ left: selPx.x, top: selPx.y }}>
          <div className="mg-pop">
            <button type="button" className="mg-x" aria-label={pt ? "Fechar" : "Close"} onClick={() => setSel(null)}>×</button>
            <div className="mg-pc">{icon(selCat)}{selCat ? name(selCat) : ""}</div>
            {selM.c === "mine" ? (
              <>
                <h3>{selM.n}</h3>
                <input id={"pin-name-" + selM.id} type="text" value={selM.n} aria-label={pt ? "Nome do marcador" : "Marker name"}
                  onChange={(e) => { const value = e.target.value; setPins((p) => p.map((x) => (x.id === selM.id ? { ...x, name: value } : x))); }} />
              </>
            ) : (
              <>
                <h3>{selM.n}</h3>
                {selM.a && <p className="mg-where">{selM.a}</p>}
                {selM.s && <img className="mg-shot" src={SHOTS + selM.s} alt="" loading="lazy" />}
                {selM.d && <p>{selM.d}</p>}
              </>
            )}
            <div className="mg-row">
              <button type="button" className={"mg-pill" + (found.has(selM.id) ? " on" : "")} onClick={() => toggleSet(setFound, selM.id)}>
                {found.has(selM.id) ? (pt ? "Encontrado" : "Found") : (pt ? "Marcar como encontrado" : "Mark as found")}
              </button>
              {selM.c === "mine"
                ? <button type="button" className="mg-link" onClick={() => { setPins((p) => p.filter((x) => x.id !== selM.id)); setSel(null); }}>{pt ? "Remover" : "Remove"}</button>
                : <button type="button" className="mg-link" onClick={() => share(selM.id)}>{copied ? (pt ? "Link copiado" : "Link copied") : (pt ? "Copiar link" : "Copy link")}</button>}
            </div>
          </div>
        </div>
      )}
      {(failed || locs.length === 0) && (
        <div className="mg-loading">{failed
          ? (pt ? "Os dados do mapa não carregaram. Recarregue a página." : "The map data did not load. Reload the page.")
          : (pt ? "Carregando o mapa..." : "Loading map...")}</div>
      )}
      {adding && <div className="mg-hint">{pt ? "Toque no mapa pra colocar o marcador" : "Tap the map to drop your marker"}</div>}

      <aside className={"mg-side" + (leftOpen ? "" : " closed")} aria-label={pt ? "Categorias do mapa" : "Map categories"}>
        <div className="mg-scroll">
          <h1 className="mg-title">{pt ? "Mapa interativo de Leonida" : "Leonida interactive map"}</h1>
          <div className="mg-meta">
            <a href="#main"><b>LEONIDA</b> WIKI</a>
            <span className="mg-langs">
              <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
              <button type="button" aria-pressed={lang === "pt"} onClick={() => setLang("pt")}>PT</button>
            </span>
          </div>
          <div className="mg-two">
            <button type="button" className="mg-pill" onClick={() => setActive(new Set(allKeys))}>{pt ? "Mostrar tudo" : "Show All"}</button>
            <button type="button" className="mg-pill" onClick={() => setActive(new Set())}>{pt ? "Esconder tudo" : "Hide All"}</button>
          </div>
          <div className="mg-search">
            <input id="mq" type="search" value={q} onChange={(e) => setQ(e.target.value)}
              placeholder={pt ? "Buscar..." : "Search..."} aria-label={pt ? "Buscar no mapa" : "Search the map"} />
            <Glyph d={UI.search} />
          </div>
          {v && (
            <ul className="mg-results">
              {results.length === 0 && <li className="none">{pt ? "Nada encontrado" : "Nothing found"}</li>}
              {results.map((m) => (
                <li key={m.id}>
                  <button type="button" onClick={() => { setActive((s) => new Set(s).add(m.c)); setSel(m.id); flyTo(m.x, m.y, 9.5, true); setQ(""); }}>
                    {icon(catOf[m.c])}
                    <span>{m.n}<small> · {catOf[m.c] ? name(catOf[m.c]) : ""}{m.a ? " · " + m.a : ""}</small></span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {sections.map((s) => {
            const open = !shut.has(s.key);
            return (
              <section key={s.key}>
                <h2 className={"mg-section" + (open ? "" : " shut")}>
                  <button type="button" aria-expanded={open} onClick={() => toggleSet(setShut, s.key)}>{name(s)}</button>
                </h2>
                {open && s.groups.map((g) => (
                  <div className="mg-group" key={g.key}>
                    <h3><button type="button" className="mg-ghead" onClick={() => toggleMany(g.cats.map((c) => c.key))}>{name(g)}</button></h3>
                    <div className="mg-cats">
                      {g.cats.map((c) => (
                        <button key={c.key} type="button" className={"mg-cat" + (active.has(c.key) ? "" : " off")} aria-pressed={active.has(c.key)}
                          title={name(c)} onClick={() => toggleSet(setActive, c.key)}>
                          {icon(c)}
                          <span className="mg-cname">{name(c)}</span>
                          <span className="mg-count">{foundOf[c.key] ? `${foundOf[c.key]}/` : ""}{countOf[c.key] || 0}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </section>
            );
          })}

          {pins.length > 0 && (
            <div className="mg-group mg-mine">
              <div className="mg-cats">
                <button type="button" className={"mg-cat" + (active.has("mine") ? "" : " off")} aria-pressed={active.has("mine")} onClick={() => toggleSet(setActive, "mine")}>
                  {icon(MINE)}<span className="mg-cname">{name(MINE)}</span><span className="mg-count">{pins.length}</span>
                </button>
              </div>
            </div>
          )}

          <h2 className="mg-section plain">{pt ? "Regiões" : "Districts"}</h2>
          <div className="mg-group">
            <div className="mg-cats">
              {districts.map((d) => (
                <button key={d.name} type="button" className="mg-cat" onClick={() => flyTo(d.x, d.y, 8.3)}><span className="mg-cname">{d.name}</span></button>
              ))}
            </div>
          </div>

          <h2 className="mg-section plain">{pt ? "No wiki" : "On the wiki"}</h2>
          <div className="mg-group">
            <div className="mg-cats">
              {([["animals", "Animals", "Animais"], ["vehicles", "Vehicles", "Veículos"], ["weapons", "Weapons", "Armas"], ["collectibles", "Collectibles", "Colecionáveis"],
                ["platinum", "Platinum guide", "Guia da platina"], ["completion", "100% checklist", "Lista dos 100%"]] as const).map(([id, en, p]) => (
                <a key={id} className="mg-cat" href={"#" + id}><span className="mg-cname">{pt ? p : en}</span></a>
              ))}
            </div>
          </div>
          <p className="mg-note">{pt
            ? "As descrições dos pontos estão em inglês, como na fonte. O que você marca fica salvo só neste navegador."
            : "What you mark is saved in this browser only."}</p>
        </div>
      </aside>
      <button type="button" className={"mg-tab left" + (leftOpen ? "" : " closed")} aria-label={leftOpen ? (pt ? "Fechar painel" : "Close panel") : (pt ? "Abrir painel" : "Open panel")} onClick={() => setLeftOpen((o) => !o)}>
        <Glyph d={leftOpen ? UI.left : UI.right} />
      </button>

      <aside className={"mg-right" + (rightOpen ? "" : " closed")} aria-label={pt ? "Progresso" : "Progress"}>
        <div className="mg-ptitle">{pt ? "Progresso" : "Progress Tracker"}</div>
        <div className="mg-prog">
          <div className="mg-bar"><i style={{ width: (total ? (doneCount / total) * 100 : 0) + "%" }} /></div>
          <span>{num(doneCount)} / {num(total)} {pt ? "encontrados" : "found"}</span>
          {progress.map((p) => <span key={p.s.key} className="mg-progline">{name(p.s)}<b>{num(p.done)} / {num(p.total)}</b></span>)}
        </div>
        <button type="button" className="mg-pill primary" aria-pressed={adding} onClick={() => setAdding((a) => !a)}>
          {adding ? (pt ? "Cancelar marcador" : "Cancel marker") : (pt ? "Adicionar marcador" : "Add marker")}
        </button>
        <button type="button" className="mg-pill" aria-pressed={hideFound} onClick={() => setHideFound((h) => !h)}>
          {hideFound ? (pt ? "Mostrar encontrados" : "Show found") : (pt ? "Esconder encontrados" : "Hide found")}
        </button>
        <label className="mg-check">
          <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
          {pt ? "Lembrar categorias ligadas" : "Remember selected categories"}
        </label>
        <ul className="mg-list">
          <li>{pt ? "Clique num ponto pra ver o que é" : "Click a point to see what it is"}</li>
          <li>{pt ? "Marque o que já achou" : "Mark what you have found"}</li>
          <li>{pt ? "Copie o link de um ponto pra mandar pra alguém" : "Copy a point's link to send to someone"}</li>
        </ul>
      </aside>
      <button type="button" className={"mg-tab right" + (rightOpen ? "" : " closed")} aria-label={rightOpen ? (pt ? "Fechar progresso" : "Close progress") : (pt ? "Abrir progresso" : "Open progress")} onClick={() => setRightOpen((o) => !o)}>
        <Glyph d={rightOpen ? UI.right : UI.left} />
      </button>

      <div className="mg-ctrls">
        <button type="button" className={"mg-round" + (adding ? " on" : "")} aria-label={pt ? "Adicionar marcador" : "Add marker"} onClick={() => setAdding((a) => !a)}><Glyph d={UI.pencil} /></button>
        <button type="button" className="mg-round" aria-label={pt ? "Tela cheia" : "Fullscreen"} onClick={fullscreen}><Glyph d={UI.full} /></button>
        <div className="mg-zoom">
          <button type="button" aria-label="Zoom in" onClick={() => mapRef.current?.zoomIn()}><Glyph d={UI.plus} /></button>
          <button type="button" aria-label="Zoom out" onClick={() => mapRef.current?.zoomOut()}><Glyph d={UI.minus} /></button>
        </div>
      </div>
      <div className="mg-daynight" role="group" aria-label={pt ? "Dia ou noite" : "Day or night"}>
        <button type="button" aria-pressed={!night} onClick={() => setNight(false)}>{pt ? "Dia" : "Day"}</button>
        <button type="button" aria-pressed={night} onClick={() => setNight(true)}>{pt ? "Noite" : "Night"}</button>
      </div>
      <a className="mg-credit" href={OPEN_REPO} target="_blank" rel="noopener noreferrer">
        <span className="mg-credit-lead">{pt ? "Dados do mapa: " : "Map data from "}</span>Open GTA 6 Map (fbritoferreira), CC BY 4.0
      </a>
    </div>
  );
}
