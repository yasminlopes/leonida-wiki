import { useEffect, useState } from "react";
import { wikiFile, type Txt } from "./content";
import { Photo, tr, useLang } from "./lib";
import type { CatalogItem } from "./catalogs/vehicles";

type Data = { groups: { id: string; name: Txt }[]; items: CatalogItem[] };

// Each catalog is its own chunk, loaded only when its page opens.
const LOADERS: Record<string, () => Promise<{ default: Data }>> = {
  vehicles: () => import("./catalogs/vehicles"),
  weapons: () => import("./catalogs/weapons"),
  animals: () => import("./catalogs/animals"),
  groups: () => import("./catalogs/groups"),
  missions: () => import("./catalogs/missions"),
};

const initials = (n: string) => n.replace(/[^A-Za-zÀ-ÿ0-9 ]/g, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

/** Big picture over the page. Closes on Escape, on the backdrop and on the button. */
export function Lightbox({ title, sub, images, onClose }: { title: string; sub?: string; images: string[]; onClose: () => void }) {
  const lang = useLang();
  const [i, setI] = useState(0);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setI((v) => (v + 1) % images.length);
      if (e.key === "ArrowLeft") setI((v) => (v - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [images.length, onClose]);
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="lb-box" onClick={(e) => e.stopPropagation()}>
        <div className="lb-head">
          <div><b>{title}</b>{sub && <span>{sub}</span>}</div>
          <button type="button" autoFocus onClick={onClose}>{lang === "pt" ? "Fechar" : "Close"}</button>
        </div>
        <div className="lb-img"><Photo key={images[i]} src={wikiFile(images[i], 1200)} alt2={wikiFile(images[i])} fallback={initials(title)} alt={title} loading="eager" /></div>
        {images.length > 1 && (
          <div className="lb-thumbs">
            {images.map((f, k) => (
              <button type="button" key={f} aria-pressed={k === i} onClick={() => setI(k)}>
                <Photo src={wikiFile(f, 160)} alt2={wikiFile(f)} fallback="" alt="" />
              </button>
            ))}
          </div>
        )}
        <p className="lb-credit">{lang === "pt" ? "Imagem: Rockstar Games, via gta.wiki" : "Image: Rockstar Games, via gta.wiki"}</p>
      </div>
    </div>
  );
}

/** Picture grid with a type filter. Click a card to see it large. */
export default function Catalog({ id }: { id: string }) {
  const lang = useLang();
  const pt = lang === "pt";
  const [data, setData] = useState<Data | null>(null);
  const [group, setGroup] = useState("all");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<CatalogItem | null>(null);
  useEffect(() => { let on = true; LOADERS[id]().then((m) => { if (on) setData(m.default); }); return () => { on = false; }; }, [id]);
  if (!data) return <p className="lede">{pt ? "Carregando as imagens..." : "Loading pictures..."}</p>;

  const v = q.trim().toLowerCase();
  const shown = data.items.filter((it) => (group === "all" || it.g === group) && (!v || it.n.toLowerCase().includes(v) || (it.sub || "").toLowerCase().includes(v)));
  return (
    <div className="cat">
      <div className="cat-top">
        <div className="chips" role="group" aria-label={pt ? "Filtrar por tipo" : "Filter by type"}>
          <button type="button" aria-pressed={group === "all"} onClick={() => setGroup("all")}>{pt ? "Tudo" : "All"} <i>{data.items.length}</i></button>
          {data.groups.map((g) => (
            <button type="button" key={g.id} aria-pressed={group === g.id} onClick={() => setGroup(g.id)}>
              {tr(g.name, lang)} <i>{data.items.filter((it) => it.g === g.id).length}</i>
            </button>
          ))}
        </div>
        <input id={"cat-q-" + id} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={pt ? "Filtrar por nome" : "Filter by name"} aria-label={pt ? "Filtrar por nome" : "Filter by name"} />
      </div>
      <p className="lede">{pt ? `Mostrando ${shown.length}. Clique numa foto pra ampliar.` : `Showing ${shown.length}. Click a picture to enlarge.`}</p>
      <div className="cat-grid">
        {shown.map((it) => (
          <button type="button" className="cat-card" key={it.n} onClick={() => setOpen(it)} disabled={!it.img}>
            <span className="cat-pic"><Photo src={it.img ? wikiFile(it.img, 320) : ""} alt2={it.img ? wikiFile(it.img) : ""} fallback={initials(it.n)} alt={it.n} /></span>
            <span className="cat-name">{it.n}</span>
            {it.sub && <span className="cat-sub">{it.sub}</span>}
          </button>
        ))}
      </div>
      {open && <Lightbox title={open.n} sub={open.sub} images={[open.img, open.img2].filter(Boolean) as string[]} onClose={() => setOpen(null)} />}
    </div>
  );
}
