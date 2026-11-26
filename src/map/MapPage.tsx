import { lazy, Suspense, useEffect, useState } from "react";
import type { Lang } from "../content";
import { store, useLang } from "../lib";

// The wiki's own map pulls in MapLibre (~800 kB): load it only when its tab opens.
const LeonidaMap = lazy(() => import("./LeonidaMap"));

// Official embed offered by Map Genie for this map (the "</>" button on their page).
// It is their page running in a frame: their map, their data, their branding.
const MAPGENIE_URL = "https://mapgenie.io/grand-theft-auto-6/maps/leonida";
const MAPGENIE_EMBED = MAPGENIE_URL + "?embed=light";

type Tab = "mapgenie" | "wiki";

/** Map page: a slim bar on top, then either the Map Genie embed or the wiki's own open map. */
export default function MapPage({ setLang }: { setLang: (l: Lang) => void }) {
  const lang = useLang();
  const pt = lang === "pt";
  // "Show on map" links from region pages only work on the wiki's own map, so open that tab for them.
  const [tab, setTab] = useState<Tab>(() => (store.get<string | null>("leonida-focus", null) ? "wiki" : "mapgenie"));

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);

  return (
    <div className="mapshell">
      <header className="mapbar">
        <a className="mapbar-home" href="#main">{pt ? "Voltar ao wiki" : "Back to the wiki"}</a>
        <div className="mapbar-tabs" role="group" aria-label={pt ? "Qual mapa" : "Which map"}>
          <button type="button" aria-pressed={tab === "mapgenie"} onClick={() => setTab("mapgenie")}>Map Genie</button>
          <button type="button" aria-pressed={tab === "wiki"} onClick={() => setTab("wiki")}>{pt ? "Mapa do wiki" : "Wiki map"}</button>
        </div>
        {tab === "mapgenie" && (
          <a className="mapbar-credit" href={MAPGENIE_URL} target="_blank" rel="noopener noreferrer">
            {pt ? "Mapa do Map Genie. Abrir no site deles" : "Map by Map Genie. Open on their site"}
          </a>
        )}
        <div className="langs" role="group" aria-label="Language">
          <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
          <button type="button" aria-pressed={lang === "pt"} onClick={() => setLang("pt")}>PT</button>
        </div>
      </header>
      <div className="mapbody">
        {tab === "mapgenie" ? (
          <iframe
            className="mapframe"
            src={MAPGENIE_EMBED}
            title={pt ? "Mapa interativo de GTA VI do Map Genie" : "Map Genie GTA VI interactive map"}
            allow="fullscreen"
          />
        ) : (
          <Suspense fallback={<div className="map-wait">{pt ? "Abrindo o mapa..." : "Opening the map..."}</div>}>
            <LeonidaMap setLang={setLang} />
          </Suspense>
        )}
      </div>
    </div>
  );
}
