import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import maplibregl, { type GeoJSONSource, type Map as MLMap, type MapMouseEvent } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { IMG, REPO_URL, type Lang } from "../content";
import { store, tr, useLang } from "../lib";
import { CATS, GROUPS, MAP_H, MAP_W, MARKERS, REGIONS, SEA_COLOR, fromLngLat, labelKind, toLngLat, type Marker } from "./data";
import "./map.css";

type Pin = { id: string; x: number; y: number; name: string };

const SEA = { day: SEA_COLOR, night: "#2d6070" }; // night = day sea at the raster's 0.55 brightness
const catOf = (id: string) => CATS.find((c) => c.id === id)!;

function Glyph({ d }: { d: string }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} fillRule="evenodd" /></svg>;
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

/** Draws one category icon (rounded tile, dark outline, glyph) for the map's symbol layer. */
function makeIcon(color: string, path: string) {
  const ratio = 2, size = 32 * ratio;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  g.shadowColor = "rgba(15,12,26,.45)";
  g.shadowBlur = 4 * ratio;
  g.shadowOffsetY = 2 * ratio;
  // thin light ring, dark outline, flat fill: reads on both sea and land
  g.beginPath();
  g.roundRect(2 * ratio, 1 * ratio, 28 * ratio, 28 * ratio, 8 * ratio);
  g.fillStyle = "#fffafa";
  g.fill();
  g.shadowColor = "transparent";
  g.beginPath();
  g.roundRect(3.5 * ratio, 2.5 * ratio, 25 * ratio, 25 * ratio, 6.5 * ratio);
  g.fillStyle = color;
  g.fill();
  g.lineWidth = 2.2 * ratio;
  g.strokeStyle = "#1b1420";
  g.stroke();
  g.save();
  g.translate(6.5 * ratio, 5.5 * ratio);
  g.scale((19 * ratio) / 24, (19 * ratio) / 24);
  g.fillStyle = "#1b1420";
  g.fill(new Path2D(path), "evenodd");
  g.restore();
  return { image: g.getImageData(0, 0, size, size), ratio };
}

function SunMark() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="mgSun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff9cb" /><stop offset=".55" stopColor="#ffd4a8" /><stop offset="1" stopColor="#ffc2d0" /></linearGradient>
        <clipPath id="mgSunC"><circle cx="24" cy="24" r="21" /></clipPath>
      </defs>
      <circle cx="24" cy="24" r="21" fill="url(#mgSun)" />
      <g clipPath="url(#mgSunC)" fill="#78487a"><rect y="27" width="48" height="2.5" /><rect y="32" width="48" height="3.5" /><rect y="38" width="48" height="10" /></g>
    </svg>
  );
}

/** Decorative palm silhouettes for the bottom of the sidebar (drawn for this project). */
function Palms() {
  const palm = (x: number, y: number, h: number, lean: number, flip = 1) => {
    const tx = x + lean, ty = y - h;
    const leaf = (ang: number, len: number, droop: number) => {
      const r = (ang * Math.PI) / 180;
      const ex = tx + Math.cos(r) * len * flip, ey = ty + Math.sin(r) * len + droop;
      const mx = tx + Math.cos(r) * len * 0.5 * flip, my = ty + Math.sin(r) * len * 0.5 - len * 0.18;
      const nx = -Math.sin(r) * 9, ny = Math.cos(r) * 9;
      return `M${tx},${ty} Q${mx + nx},${my + ny} ${ex},${ey} Q${mx - nx},${my - ny} ${tx},${ty}Z`;
    };
    const trunk = `M${x - 7},${y} Q${x + lean * 0.35 - 6},${y - h * 0.55} ${tx - 3},${ty} L${tx + 3},${ty} Q${x + lean * 0.35 + 6},${y - h * 0.55} ${x + 7},${y}Z`;
    const leaves = [[-160, 92, 34], [-125, 86, 18], [-90, 70, 4], [-55, 88, 16], [-20, 96, 34], [10, 80, 46], [-190, 74, 50]]
      .map(([a, l, d]) => leaf(a, l, d)).join(" ");
    return <path d={trunk + " " + leaves} />;
  };
  return (
    <svg className="mg-palms" viewBox="0 0 422 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {palm(70, 300, 210, 30)}
      {palm(320, 300, 250, -40, -1)}
      {palm(390, 300, 150, -20, -1)}
      {palm(200, 300, 120, 18)}
    </svg>
  );
}

/** Full-screen interactive map on MapLibre: floating category sidebar, progress panel, round controls, day/night. */
export default function LeonidaMap({ setLang }: { setLang: (l: Lang) => void }) {
  const lang = useLang();
  const pt = lang === "pt";
  const boxRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MLMap | null>(null);
  const [ready, setReady] = useState(false);
  const [mapState, setMapState] = useState<"loading" | "ok" | "error">("loading");
  const [active, setActive] = useState(() => new Set(CATS.map((c) => c.id)));
  const [hideFound, setHideFound] = useState(false);
  const [night, setNight] = useState(false);
  const [leftOpen, setLeftOpen] = useState(() => window.innerWidth > 760);
  const [rightOpen, setRightOpen] = useState(() => window.innerWidth > 1100);
  const [found, setFound] = useState(() => new Set(store.get<string[]>("leonida-found", [])));
  const [pins, setPins] = useState<Pin[]>(() => store.get<Pin[]>("leonida-pins", []));
  const [sel, setSel] = useState<string | null>(null);
  const [selPx, setSelPx] = useState<{ x: number; y: number } | null>(null);
  const [adding, setAdding] = useState(false);
  const [q, setQ] = useState("");
  const addingRef = useRef(adding);
  const pinsLen = useRef(pins.length);
  const ptRef = useRef(pt);
  addingRef.current = adding;
  pinsLen.current = pins.length;
  ptRef.current = pt;

  useEffect(() => store.set("leonida-found", [...found]), [found]);
  useEffect(() => store.set("leonida-pins", pins), [pins]);
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);

  const all: Marker[] = useMemo(() => MARKERS.concat(pins.map((p) => ({ ...p, cat: "mine" }))), [pins]);
  const byId = useMemo(() => Object.fromEntries(all.map((m) => [m.id, m])), [all]);
  const doneBase = MARKERS.filter((m) => found.has(m.id)).length;
  const padding = useCallback(() => {
    const narrow = window.innerWidth <= 760;
    return {
      top: 30, bottom: 30,
      left: leftOpen && !narrow ? 460 : 30,
      right: rightOpen && !narrow ? 310 : 90,
    };
  }, [leftOpen, rightOpen]);

  // ---------- create the map once ----------
  useEffect(() => {
    const map = new maplibregl.Map({
      container: boxRef.current!,
      style: {
        version: 8,
        sources: {
          leonida: { type: "image", url: IMG.map, coordinates: [toLngLat(0, 0), toLngLat(MAP_W, 0), toLngLat(MAP_W, MAP_H), toLngLat(0, MAP_H)] },
        },
        layers: [
          { id: "sea", type: "background", paint: { "background-color": SEA.day } },
          { id: "leonida", type: "raster", source: "leonida", paint: { "raster-fade-duration": 0 } },
        ],
      },
      attributionControl: false,
      dragRotate: false,
      pitchWithRotate: false,
      touchPitch: false,
      renderWorldCopies: false,
      minZoom: 9.6,
      maxZoom: 14.6,
      maxBounds: [toLngLat(-900, MAP_H + 900), toLngLat(MAP_W + 900, -900)],
    });
    map.touchZoomRotate.disableRotation();
    map.scrollZoom.setWheelZoomRate(1 / 150); // same wheel speed as the reference (MapLibre default is 1/450)
    map.keyboard.disableRotation();
    mapRef.current = map;

    map.on("error", (e) => {
      if ((e as { sourceId?: string }).sourceId === "leonida") setMapState("error");
    });
    map.once("idle", () => setMapState((s) => (s === "error" ? s : "ok")));

    map.on("load", () => {
      for (const c of CATS) {
        const { image, ratio } = makeIcon(c.color, c.icon);
        map.addImage("cat-" + c.id, image, { pixelRatio: ratio });
      }
      map.addSource("markers", { type: "geojson", data: { type: "FeatureCollection", features: [] }, promoteId: "id" });
      map.addLayer({
        id: "markers", type: "symbol", source: "markers",
        layout: {
          "icon-image": ["concat", "cat-", ["get", "cat"]],
          "icon-size": 1, // fixed screen size at every zoom, like the reference
          // sit just above the printed place name instead of covering it
          "icon-anchor": "bottom",
          "icon-offset": [0, -6],
          "icon-allow-overlap": true,
          "icon-ignore-placement": true,
          "symbol-sort-key": ["get", "order"],
        },
        paint: {
          "icon-opacity": ["case", ["boolean", ["feature-state", "found"], false], 0.4, 1],
        },
      });
      setReady(true);
    });

    map.on("click", (e: MapMouseEvent) => {
      const hit = map.queryRenderedFeatures(e.point, { layers: ["markers"] })[0];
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
    // Place names: DOM labels pinned to the map. Their size follows the zoom (like text printed on the map),
    // and the smaller kinds only appear once there is room for them.
    const box = boxRef.current!;
    const labelMarkers = MARKERS.flatMap((m) => {
      const kind = labelKind(m);
      if (!kind) return [];
      const el = document.createElement("span");
      el.className = "mg-label k-" + kind;
      el.textContent = tr(m.t, "en");
      return [new maplibregl.Marker({ element: el, anchor: "top" }).setLngLat(toLngLat(m.x, m.y)).addTo(map)];
    });
    const sizeLabels = () => {
      const z = map.getZoom();
      box.style.setProperty("--ls", String(2 ** (z - 11)));
      box.dataset.zb = z < 11.6 ? "0" : z < 12.5 ? "1" : "2";
    };
    sizeLabels();
    map.on("zoom", sizeLabels);

    map.on("mouseenter", "markers", () => { map.getCanvas().style.cursor = "pointer"; });
    map.on("mouseleave", "markers", () => { map.getCanvas().style.cursor = ""; });

    return () => { labelMarkers.forEach((l) => l.remove()); map.remove(); mapRef.current = null; };
  }, []);

  // first view: the whole state between the two panels, or a region sent from a wiki page
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    const focus = store.get<string | null>("leonida-focus", null);
    const r = focus ? REGIONS.find((x) => x.id === focus) : null;
    if (focus) store.set("leonida-focus", null);
    if (r) map.jumpTo({ center: toLngLat(r.x, r.y), zoom: 12.4 });
    else map.fitBounds([toLngLat(640, 3270), toLngLat(2830, 250)], { padding: padding(), animate: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  // ---------- keep the marker layer in sync ----------
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    const order = Object.fromEntries(CATS.map((c, i) => [c.id, i]));
    (map.getSource("markers") as GeoJSONSource).setData({
      type: "FeatureCollection",
      features: all.map((m) => ({
        type: "Feature",
        properties: { id: m.id, cat: m.cat, order: order[m.cat] },
        geometry: { type: "Point", coordinates: toLngLat(m.x, m.y) },
      })),
    });
  }, [all, ready]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    const filters: maplibregl.ExpressionSpecification[] = [["in", ["get", "cat"], ["literal", [...active]]]];
    if (hideFound) filters.push(["!", ["in", ["get", "id"], ["literal", [...found]]]]);
    map.setFilter("markers", ["all", ...filters]);
    for (const m of all) map.setFeatureState({ source: "markers", id: m.id }, { found: found.has(m.id) });
  }, [active, hideFound, found, all, ready]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    const sea = night ? SEA.night : SEA.day;
    map.setPaintProperty("sea", "background-color", sea);
    map.setPaintProperty("leonida", "raster-brightness-max", night ? 0.55 : 1);
  }, [night, ready]);

  // popup follows its marker while the map moves
  const selM = sel ? byId[sel] : undefined;
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selM) { setSelPx(null); return; }
    const place = () => { const p = map.project(toLngLat(selM.x, selM.y)); setSelPx({ x: p.x, y: p.y }); };
    place();
    map.on("move", place);
    return () => { map.off("move", place); };
  }, [selM]);

  const flyTo = (x: number, y: number, zoom: number) => {
    const map = mapRef.current;
    if (!map) return;
    map.flyTo({ center: toLngLat(x, y), zoom: Math.max(map.getZoom(), zoom), speed: 1.6, essential: true });
  };
  const toggleSet = (setter: typeof setActive, id: string) =>
    setter((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const nameOf = (m: Marker) => (m.cat === "mine" ? m.name ?? "" : tr(m.t, lang));
  const v = q.trim().toLowerCase();
  const results = v ? all.filter((m) => nameOf(m).toLowerCase().includes(v)).slice(0, 10) : [];
  const fullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else document.documentElement.requestFullscreen?.().catch(() => {});
  };

  return (
    <div className={"mg" + (night ? " night" : "")}>
      <div ref={boxRef} className={"mg-view" + (adding ? " adding" : "")} />

      {selM && selPx && active.has(selM.cat) && (
        <div className="mg-popwrap" style={{ left: selPx.x, top: selPx.y }}>
          <div className="mg-pop">
            <button type="button" className="mg-x" aria-label={pt ? "Fechar" : "Close"} onClick={() => setSel(null)}>×</button>
            <div className="mg-pc"><span className="mg-ic" style={{ background: catOf(selM.cat).color }}><Glyph d={catOf(selM.cat).icon} /></span>{tr(catOf(selM.cat).name, lang)}</div>
            {selM.cat === "mine" ? (
              <>
                <h3>{selM.name}</h3>
                <input id={"pin-name-" + selM.id} type="text" value={selM.name} aria-label={pt ? "Nome do marcador" : "Marker name"}
                  onChange={(e) => { const name = e.target.value; setPins((p) => p.map((x) => (x.id === selM.id ? { ...x, name } : x))); }} />
              </>
            ) : (
              <>
                <h3>{tr(selM.t, lang)}</h3>
                <p>{tr(selM.d ?? catOf(selM.cat).about, lang)}</p>
              </>
            )}
            <div className="mg-row">
              <button type="button" className={"mg-pill" + (found.has(selM.id) ? " on" : "")} onClick={() => toggleSet(setFound, selM.id)}>
                {found.has(selM.id) ? (pt ? "Encontrado" : "Found") : (pt ? "Marcar como encontrado" : "Mark as found")}
              </button>
              {selM.cat === "mine" ? (
                <button type="button" className="mg-link" onClick={() => { setPins((p) => p.filter((x) => x.id !== selM.id)); setSel(null); }}>{pt ? "Remover" : "Remove"}</button>
              ) : selM.r ? (
                <a className="mg-link" href={"#" + selM.r}>{REGIONS.find((r) => r.id === selM.r)?.name}</a>
              ) : null}
            </div>
          </div>
        </div>
      )}
      {mapState !== "ok" && (
        <div className="mg-loading">{mapState === "loading"
          ? (pt ? "Carregando o mapa..." : "Loading map...")
          : (pt ? "O mapa não carregou. Confira a internet e recarregue a página." : "The map did not load. Check your connection and reload.")}</div>
      )}
      {adding && <div className="mg-hint">{pt ? "Toque no mapa pra colocar o marcador" : "Tap the map to drop your marker"}</div>}

      {/* ---------- left sidebar ---------- */}
      <aside className={"mg-side" + (leftOpen ? "" : " closed")} aria-label={pt ? "Categorias do mapa" : "Map categories"}>
        <Palms />
        <div className="mg-scroll">
          <a className="mg-logo" href="#main" aria-label="Leonida Wiki"><SunMark /></a>
          <h1 className="mg-title">{pt ? "Mapa interativo de Leonida" : "Leonida interactive map"}</h1>
          <div className="mg-meta">
            <a href="#main"><b>LEONIDA</b> WIKI</a>
            <a href={REPO_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
            <span className="mg-langs">
              <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
              <button type="button" aria-pressed={lang === "pt"} onClick={() => setLang("pt")}>PT</button>
            </span>
          </div>
          <div className="mg-two">
            <button type="button" className="mg-pill" onClick={() => setActive(new Set(CATS.map((c) => c.id)))}>{pt ? "Mostrar tudo" : "Show All"}</button>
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
                  <button type="button" onClick={() => { setActive((s) => new Set(s).add(m.cat)); setSel(m.id); flyTo(m.x, m.y, 13); setQ(""); }}>
                    <span className="mg-ic" style={{ background: catOf(m.cat).color }}><Glyph d={catOf(m.cat).icon} /></span>{nameOf(m)}
                  </button>
                </li>
              ))}
            </ul>
          )}

          <h2 className="mg-section">{pt ? "Locais" : "Locations"}</h2>
          {GROUPS.map((g) => (
            <div className="mg-group" key={g.id}>
              <h3>{tr(g.name, lang)}</h3>
              <div className="mg-cats">
                {CATS.filter((c) => c.group === g.id).map((c) => (
                  <button key={c.id} type="button" className={"mg-cat" + (active.has(c.id) ? "" : " off")} aria-pressed={active.has(c.id)} onClick={() => toggleSet(setActive, c.id)}>
                    <span className="mg-ic" style={{ background: c.color }}><Glyph d={c.icon} /></span>
                    <span className="mg-cname">{tr(c.name, lang)}</span>
                    <span className="mg-count">{all.filter((m) => m.cat === c.id).length}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}

          <h2 className="mg-section">{pt ? "Regiões" : "Regions"}</h2>
          <div className="mg-group">
            <div className="mg-cats">
              {REGIONS.map((r) => (
                <button key={r.id} type="button" className="mg-cat" onClick={() => flyTo(r.x, r.y, 12.2)}>
                  <span className="mg-cname">{r.name}</span>
                </button>
              ))}
            </div>
          </div>
          <p className="mg-note">{pt
            ? "Mapa oficial de Leonida (Rockstar Games), servido pelo gta.wiki. Nomes dos lugares do mapa oficial e do gta.wiki (CC BY-NC-SA 3.0). Locais da história têm posição aproximada."
            : "Official Leonida map (Rockstar Games), served by gta.wiki. Place names from the official map and gta.wiki (CC BY-NC-SA 3.0). Story spots are approximate."}</p>
          <a className="mg-contrib" href={REPO_URL} target="_blank" rel="noopener noreferrer">
            <b>{pt ? "Projeto open source" : "Open source project"}</b>
            <span>{pt ? "Falta um lugar? Contribua no GitHub" : "Missing a place? Contribute on GitHub"}</span>
          </a>
        </div>
      </aside>
      <button type="button" className={"mg-tab left" + (leftOpen ? "" : " closed")} aria-label={leftOpen ? (pt ? "Fechar painel" : "Close panel") : (pt ? "Abrir painel" : "Open panel")} onClick={() => setLeftOpen((o) => !o)}>
        <Glyph d={leftOpen ? UI.left : UI.right} />
      </button>

      {/* ---------- right progress panel ---------- */}
      <aside className={"mg-right" + (rightOpen ? "" : " closed")} aria-label={pt ? "Progresso" : "Progress"}>
        <div className="mg-ptitle">{pt ? "Progresso" : "Progress Tracker"}</div>
        <div className="mg-prog">
          <div className="mg-bar"><i style={{ width: (doneBase / MARKERS.length) * 100 + "%" }} /></div>
          <span>{doneBase} / {MARKERS.length} {pt ? "encontrados" : "found"}</span>
        </div>
        <button type="button" className="mg-pill primary" aria-pressed={adding} onClick={() => setAdding((a) => !a)}>
          {adding ? (pt ? "Cancelar marcador" : "Cancel marker") : (pt ? "Adicionar marcador" : "Add marker")}
        </button>
        <button type="button" className="mg-pill" aria-pressed={hideFound} onClick={() => setHideFound((h) => !h)}>
          {hideFound ? (pt ? "Mostrar encontrados" : "Show found") : (pt ? "Esconder encontrados" : "Hide found")}
        </button>
        <h4 className="mg-feat">{pt ? "Recursos" : "Features"}</h4>
        <ul className="mg-list">
          <li>{pt ? "Marque os lugares que já visitou" : "Mark places you have visited"}</li>
          <li>{pt ? "Crie seus próprios marcadores" : "Add your own markers"}</li>
          <li>{pt ? "Tudo fica salvo neste navegador" : "Everything is saved in this browser"}</li>
          <li>{pt ? "Abra cada região no wiki" : "Open each region in the wiki"}</li>
        </ul>
      </aside>
      <button type="button" className={"mg-tab right" + (rightOpen ? "" : " closed")} aria-label={rightOpen ? (pt ? "Fechar progresso" : "Close progress") : (pt ? "Abrir progresso" : "Open progress")} onClick={() => setRightOpen((o) => !o)}>
        <Glyph d={rightOpen ? UI.right : UI.left} />
      </button>

      {/* ---------- controls ---------- */}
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
    </div>
  );
}
