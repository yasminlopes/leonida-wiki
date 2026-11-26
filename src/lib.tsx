import { createContext, useContext, useEffect, useState, type ImgHTMLAttributes } from "react";
import { PAGES, type Lang, type Text } from "./content";

export const LangCtx = createContext<Lang>("pt");
export const useLang = () => useContext(LangCtx);

export const tr = (v: Text | number | undefined, l: Lang): string =>
  v == null ? "" : typeof v === "string" || typeof v === "number" ? String(v) : v[l];

export const PAGE_BY_ID = Object.fromEntries(PAGES.map((p) => [p.id, p]));

export const store = {
  get<V>(k: string, fb: V): V {
    try {
      const v = localStorage.getItem(k);
      return v == null ? fb : (JSON.parse(v) as V);
    } catch {
      return fb;
    }
  },
  set(k: string, v: unknown) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {
      /* storage blocked: the app keeps working without it */
    }
  },
};

/** Text with **bold** and [[page-id|label]] links. */
export function Rich({ s }: { s: Text }) {
  const lang = useLang();
  const parts = tr(s, lang).split(/(\*\*[^*]+\*\*|\[\[[^\]]+\]\])/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**")) return <b key={i}>{p.slice(2, -2)}</b>;
        if (p.startsWith("[[")) {
          const [id, label] = p.slice(2, -2).split("|");
          return <a key={i} href={"#" + id}>{label || id}</a>;
        }
        return p;
      })}
    </>
  );
}

/** Image from the GTA Wiki CDN; shows the fallback (initials) if it fails to load. */
export function Photo({ src, fallback, ...rest }: ImgHTMLAttributes<HTMLImageElement> & { fallback: string }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  if (!src || failed) return <span className="fallback">{fallback}</span>;
  return <img src={src} referrerPolicy="no-referrer" loading="lazy" decoding="async" onError={() => setFailed(true)} {...rest} />;
}

export function useHashRoute() {
  const read = () => {
    const h = (location.hash || "").slice(1);
    return PAGE_BY_ID[h] ? h : "main";
  };
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => {
      setRoute(read());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}
