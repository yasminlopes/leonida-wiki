import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { IMG, NAV, NOTE, PAGES, REPO_URL, wikiFile, type Txt, T, type Block as BlockT, type Lang, type Page } from "./content";
import { LangCtx, PAGE_BY_ID, Photo, Rich, store, tr, useHashRoute, useLang } from "./lib";
import Catalog, { Lightbox } from "./Catalog";
import Checklist from "./Checklist";
import MapPage from "./map/MapPage";

// 800+ songs: load the radio data only when the music page opens.
const RadioList = lazy(() => import("./RadioList"));
import { CATS, MARKERS } from "./map/data";
import { PEOPLE, PEOPLE_GROUPS } from "./people";

/* ---------------- header ---------------- */
function SunLogo() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="sunG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd27a" /><stop offset=".55" stopColor="#ff8a5a" /><stop offset="1" stopColor="#ff4f7b" />
        </linearGradient>
        <clipPath id="sunC"><circle cx="24" cy="24" r="21" /></clipPath>
      </defs>
      <circle cx="24" cy="24" r="21" fill="url(#sunG)" />
      <g clipPath="url(#sunC)" fill="#1f8a94">
        <rect x="0" y="27" width="48" height="2.5" /><rect x="0" y="32" width="48" height="3.5" /><rect x="0" y="38" width="48" height="10" />
      </g>
      <circle cx="24" cy="24" r="21" fill="none" stroke="#5a2d14" strokeWidth="2.5" />
    </svg>
  );
}

function Search() {
  const lang = useLang();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const hay = useMemo(() => PAGES.map((p) => ({ p, text: (JSON.stringify(p) + (p.id === "all-characters" ? JSON.stringify(PEOPLE) : "")).toLowerCase() })), []);
  const v = q.trim().toLowerCase();
  const hits = v ? hay.filter((h) => h.text.includes(v)).slice(0, 8).map((h) => h.p) : [];
  useEffect(() => {
    const off = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", off);
    return () => document.removeEventListener("click", off);
  }, []);
  const close = () => { setQ(""); setOpen(false); };
  const ph = lang === "pt" ? "Buscar no wiki" : "Search the wiki";
  return (
    <div className="search" ref={ref}>
      <input id="q" type="search" autoComplete="off" placeholder={ph} aria-label={ph} value={q}
        onChange={(e) => { setQ(e.target.value); setOpen(true); }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && hits[0]) { location.hash = hits[0].id; close(); }
          if (e.key === "Escape") close();
        }} />
      {open && v && (
        <ul className="results">
          {hits.length === 0 && <li className="none">{lang === "pt" ? "Nenhuma página encontrada" : "No pages found"}</li>}
          {hits.map((p) => <li key={p.id}><a href={"#" + p.id} onClick={close}>{tr(p.title, lang)}</a></li>)}
        </ul>
      )}
    </div>
  );
}

function Header({ setLang }: { setLang: (l: Lang) => void }) {
  const lang = useLang();
  return (
    <header className="top">
      <a className="logo" href="#main" aria-label="Leonida Wiki">
        <SunLogo />
        <span><b>Leonida Wiki</b>
          <small>{lang === "pt" ? "O wiki não oficial de Grand Theft Auto VI" : "The unofficial Grand Theft Auto VI wiki"}</small></span>
      </a>
      <Search />
      <div className="langs" role="group" aria-label="Language">
        <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
        <button type="button" aria-pressed={lang === "pt"} onClick={() => setLang("pt")}>PT</button>
      </div>
    </header>
  );
}

function Sidebar({ route }: { route: string }) {
  const lang = useLang();
  return (
    <nav className="side" aria-label="Wiki">
      {NAV.map((g, i) => (
        <div className="box" key={i}>
          <h3>{tr(g.h, lang)}</h3>
          <ul>{g.ids.map((id) => (
            <li key={id}><a href={"#" + id} className={route === id ? "on" : ""}>{tr(PAGE_BY_ID[id].title, lang)}</a></li>
          ))}</ul>
        </div>
      ))}
    </nav>
  );
}

function Navbox() {
  const lang = useLang();
  const row = (label: ReturnType<typeof T>, ids: string[]) => (
    <div className="r"><b>{tr(label, lang)}</b><div>{ids.map((id) => <a key={id} href={"#" + id}>{tr(PAGE_BY_ID[id].title, lang)}</a>)}</div></div>
  );
  return (
    <div className="navbox">
      <div className="h">Grand Theft Auto VI</div>
      {row(T("People", "Pessoas"), ["lucia", "jason", "cal", "boobie", "drequan", "real-dimez", "raul", "brian", "all-characters", "cast"])}
      {row(T("Places", "Lugares"), ["leonida", "counties", "vice-city", "leonida-keys", "grassrivers", "port-gellhorn", "ambrosia", "mount-kalaga", "map"])}
      {row(T("Game", "Jogo"), ["gameplay", "criminal-profile", "music", "editions", "trailers", "reception", "history", "development", "faq"])}
      {row(T("To do", "O que fazer"), ["missions", "side-missions", "random-events", "collectibles", "completion", "platinum", "challenges", "activities", "robberies", "easter-eggs", "vehicles", "weapons", "clothing", "safehouses", "cheats"])}
      {row(T("World", "Mundo"), ["gangs", "law", "animals", "counties"])}
    </div>
  );
}

/* ---------------- small picture gallery ---------------- */
function Gallery({ items }: { items: { img: string; cap: Txt; whole?: boolean }[] }) {
  const lang = useLang();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="gal">
      {items.map((it, i) => (
        <button type="button" key={it.img} onClick={() => setOpen(i)}>
          <span className={it.whole ? "cat-pic whole" : "cat-pic"}><Photo src={wikiFile(it.img, 480)} alt2={wikiFile(it.img)} fallback="" alt={tr(it.cap, lang)} /></span>
          <span className="cat-sub">{tr(it.cap, lang)}</span>
        </button>
      ))}
      {open !== null && <Lightbox title={tr(items[open].cap, lang)} images={[items[open].img]} onClose={() => setOpen(null)} />}
    </div>
  );
}

/* ---------------- article blocks ---------------- */
function Block({ b }: { b: BlockT }) {
  const lang = useLang();
  if (b.h) return <h2>{tr(b.h, lang)}</h2>;
  if (b.p) return <p><Rich s={b.p} /></p>;
  if (b.lede) return <p className="lede">{tr(b.lede, lang)}</p>;
  if (b.stub) return <div className="stub"><b>{tr(b.stub[0], lang)}</b> {tr(b.stub[1], lang)}</div>;
  if (b.table) return (
    <div className="tw"><table className="wt">
      <thead><tr>{b.table.head.map((h, i) => <th key={i}>{tr(h, lang)}</th>)}</tr></thead>
      <tbody>{b.table.rows.map((r, i) => (
        <tr key={i}>{r.map((c, j) => <td key={j} className={/^US\$/.test(tr(c, lang)) ? "num" : ""}><Rich s={c} /></td>)}</tr>
      ))}</tbody>
    </table></div>
  );
  if (b.timeline) return (
    <ol className="tl">{b.timeline.map((e, i) => (
      <li key={i} className={e.big ? "big" : ""}><time>{e.d}</time>{tr(e.t, lang)}</li>
    ))}</ol>
  );
  if (b.refs) return (
    <ol className="refs">{b.refs.map(([label, url]) => (
      <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{label}</a></li>
    ))}</ol>
  );
  if (b.cards) return (
    <div className="cards">{b.cards.map((c) => (
      <div className="card" key={c.i}>
        <div className={"av" + (c.main ? " p" : "")}><Photo src={c.img} fallback={c.i} alt={c.name} /></div>
        <div>
          <h4>{c.link ? <a href={"#" + c.link}>{c.name}</a> : c.name}
            {c.main && <span className="tag">{lang === "pt" ? "Jogável" : "Playable"}</span>}</h4>
          <p>{tr(c.d, lang)}</p>
        </div>
      </div>
    ))}</div>
  );
  if (b.places) {
    const here = MARKERS.filter((m) => m.r === b.places && m.cat !== "story");
    const groups = CATS.map((c) => ({ c, list: here.filter((m) => m.cat === c.id) })).filter((g) => g.list.length > 0);
    return (
      <>
        <div className="tw"><table className="wt">
          <thead><tr><th>{lang === "pt" ? "Tipo" : "Type"}</th><th>{lang === "pt" ? "Lugares" : "Places"}</th></tr></thead>
          <tbody>{groups.map(({ c, list }) => (
            <tr key={c.id}><td className="num"><b>{tr(c.name, lang)}</b> ({list.length})</td><td>{list.map((m) => tr(m.t, lang)).join(", ")}</td></tr>
          ))}</tbody>
        </table></div>
        <p><a href="#map" onClick={() => store.set("leonida-focus", b.places)}>{lang === "pt" ? "Ver esses lugares no mapa" : "See these places on the map"}</a></p>
      </>
    );
  }
  if (b.radio) return <Suspense fallback={<p className="lede">{lang === "pt" ? "Carregando as rádios..." : "Loading stations..."}</p>}><RadioList /></Suspense>;
  if (b.givers) return (
    <div className="cards givers">{b.givers.map((x) => (
      <div className="card" key={x.name}>
        <div className="av"><Photo src={x.img} fallback={x.name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase()} alt={x.name} /></div>
        <div>
          <h4>{x.link ? <a href={"#" + x.link}>{x.name}</a> : x.name}</h4>
          <p><b>{lang === "pt" ? "Onde: " : "Where: "}</b>{tr(x.where, lang)}</p>
          <p className="by"><b>{lang === "pt" ? "Missões: " : "Missions: "}</b>{x.missions}</p>
        </div>
      </div>
    ))}</div>
  );
  if (b.checklist) return <Checklist id={b.checklist} />;
  if (b.catalog) return <Catalog id={b.catalog} />;
  if (b.gallery) return <Gallery items={b.gallery} />;
  if (b.people) return (
    <>
      {PEOPLE_GROUPS.map((g) => {
        const list = PEOPLE.filter((x) => x.g === g.id);
        return (
          <div key={g.id}>
            <h2>{tr(g.name, lang)} ({list.length})</h2>
            <div className="cards">{list.map((x) => (
              <div className="card" key={x.n}>
                <div className="av"><Photo src={x.img} fallback={x.n.replace(/[^A-Za-zÀ-ÿ ]/g, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase()} alt={x.n} /></div>
                <div>
                  <h4>{x.link ? <a href={"#" + x.link}>{x.n}</a> : x.n}</h4>
                  <p>{tr(x.r, lang)}</p>
                  {x.a && <p className="by">{lang === "pt" ? "Interpretação: " : "Played by: "}{x.a}</p>}
                </div>
              </div>
            ))}</div>
          </div>
        );
      })}
    </>
  );
  if (b.warn) return <div className="spoil"><b>Spoiler</b><span>{tr(b.warn, lang)}</span></div>;
  if (b.qa) return (
    <dl className="qa">{b.qa.map(([q, a], i) => (
      <div key={i}><dt>{tr(q, lang)}</dt><dd><Rich s={a} /></dd></div>
    ))}</dl>
  );
  return null;
}

function Infobox({ page }: { page: Page }) {
  const lang = useLang();
  const info = page.info!;
  return (
    <aside className="info">
      <div className="ttl">{info.ttl || tr(page.title, lang)}</div>
      <div className={"portrait" + (info.wide ? " wide" : "")}>
        <Photo src={info.img} fallback={info.i} alt={info.ttl || tr(page.title, lang)} />
      </div>
      {info.img && <div className="credit">{lang === "pt" ? "Arte oficial: Rockstar Games" : "Official art: Rockstar Games"}</div>}
      <table><tbody>
        {info.rows.map(([k, v], i) => <tr key={i}><th>{tr(k, lang)}</th><td><Rich s={v} /></td></tr>)}
        {page.region && (
          <tr><th>{lang === "pt" ? "No mapa" : "On the map"}</th>
            <td><a href="#map" onClick={() => store.set("leonida-focus", page.id)}>{lang === "pt" ? "Ver no mapa" : "Show on map"}</a></td></tr>
        )}
      </tbody></table>
    </aside>
  );
}

function Article({ page }: { page: Page }) {
  const lang = useLang();
  return (
    <section>
      {page.tabs && <div className="tabs">{page.tabs.map((t, i) => <span key={i} className={i === 0 ? "cur" : ""}>{tr(t, lang)}</span>)}</div>}
      <h1>{tr(page.title, lang)}</h1>
      {page.info && <Infobox page={page} />}
      {page.note && <div className="spoil"><b>Spoiler</b><span>{tr(NOTE, lang)}</span></div>}
      {page.body?.map((b, i) => <Block key={i} b={b} />)}
    </section>
  );
}

/* ---------------- main page ---------------- */
function MainPage() {
  const lang = useLang();
  const pt = lang === "pt";
  const facts: [ReturnType<typeof T> | string, string][] = [
    [T("Released", "Lançamento"), "19/11/2026"], ["Metacritic", "99"],
    [T("Day-one sales", "Vendas no dia 1"), "US$ 3,79 bi"], [T("Pre-launch copies", "Cópias na pré-venda"), "32,5 mi"],
    [T("Radio stations", "Estações de rádio"), "24"], [T("Places on the map", "Lugares no mapa"), String(MARKERS.length)],
  ];
  const portal: [string, string][] = [
    ["characters", IMG.hero], ["map", IMG.mapThumb], ["vice-city", IMG["vice-city"]],
    ["leonida-keys", IMG["leonida-keys"]], ["grassrivers", IMG.grassrivers], ["mount-kalaga", IMG["mount-kalaga"]],
    ["ambrosia", IMG.ambrosia], ["port-gellhorn", IMG["port-gellhorn"]],
  ];
  const dyk = [
    T("...that Lucia Caminos is the first woman to lead a mainline Grand Theft Auto game since the 2D era?", "...que Lucia Caminos é a primeira mulher protagonista de um GTA principal desde a era 2D?"),
    T("...that the first trailer went up a day early, on 4 December 2023, after it leaked?", "...que o primeiro trailer saiu um dia antes, em 4 de dezembro de 2023, porque tinha vazado?"),
    T("...that the boxed copy holds only a download code, with no disc inside?", "...que a caixa física traz só um código de download, sem disco dentro?"),
    T("...that Leonida is the series' take on Florida, the way San Andreas stood in for California?", "...que Leonida é a versão da série para a Flórida, assim como San Andreas era a Califórnia?"),
  ];
  dyk.push(
    T("...that the wanted level goes back to six stars?", "...que o nível de procurado voltou a ter seis estrelas?"),
    T("...that the radio also plays on foot, through earbuds paired with the phone?", "...que o rádio também toca a pé, por fones pareados com o celular?"),
  );
  const news: [string, ReturnType<typeof T>][] = [
    ["20/11/2026", T("Take-Two estimates US$ 3.79 billion in day-one retail sales.", "A Take-Two estima US$ 3,79 bilhões em vendas no varejo no primeiro dia.")],
    ["19/11/2026", T("Worldwide launch, rolling out at midnight local time.", "Lançamento mundial, liberado à meia-noite no horário local.")],
    ["18/11/2026", T("Reviews go live: 99 on Metacritic, tying the all-time record.", "Saem as análises: 99 no Metacritic, empate com o recorde histórico.")],
    ["15/10/2026", T("Launch trailer released.", "Sai o trailer de lançamento.")],
  ];
  return (
    <section>
      <div className="tabs"><span className="cur">{pt ? "Página" : "Page"}</span><span>{pt ? "Discussão" : "Discussion"}</span></div>
      <div className="hero">
        <Photo src={IMG.hero} fallback="" alt="Jason e Lucia" loading="eager" />
        <div className="hero-txt">
          <h1>{pt ? "Boas-vindas ao Leonida Wiki" : "Welcome to Leonida Wiki"}</h1>
          <p>{pt
            ? "O guia feito por fãs sobre Lucia, Jason e o ensolarado estado de Leonida."
            : "The fan-made guide to Lucia, Jason and the sun-soaked state of Leonida."}</p>
        </div>
      </div>
      <div className="welcome">
        <div className="hello">
          <h2>{pt ? "Grand Theft Auto VI chegou" : "Grand Theft Auto VI is out"}</h2>
          <p>{pt
            ? "Lançado em 19 de novembro de 2026 para PlayStation 5 e Xbox Series X|S, o jogo chegou com nota 99 no Metacritic, empatando com a maior nota da história do site."
            : "Released on 19 November 2026 for PlayStation 5 and Xbox Series X|S, the game reached a Metascore of 99 at launch, tying the highest score on record."}</p>
          <p><b>{pt ? "Política de spoiler:" : "Spoiler policy:"}</b> {pt
            ? "personagens e lugares trazem só o que a Rockstar mostrou antes do lançamento. As páginas de missões listam nomes, com aviso, e não contam o enredo."
            : "characters and places cover only what Rockstar showed before launch. Mission pages list names, with a warning, and do not tell the plot."}</p>
        </div>
        <div className="facts">{facts.map(([k, v], i) => (
          <div className="fact" key={i}><small>{tr(k, lang)}</small><b className="num">{v}</b></div>
        ))}</div>
      </div>
      <h2>{pt ? "Explore o wiki" : "Browse the wiki"}</h2>
      <div className="portal">{portal.map(([id, img]) => (
        <a key={id} href={"#" + id}>
          <div className="art"><Photo src={img} fallback={tr(PAGE_BY_ID[id].title, lang).slice(0, 2).toUpperCase()} alt="" /></div>
          <span>{tr(PAGE_BY_ID[id].title, lang)}</span>
        </a>
      ))}</div>
      <div className="two">
        <div className="panel"><h3>{pt ? "Você sabia..." : "Did you know..."}</h3><div className="in"><ul>
          {dyk.map((d, i) => <li key={i}>{tr(d, lang)}</li>)}
        </ul></div></div>
        <div className="panel"><h3>{pt ? "Últimas notícias" : "Latest news"}</h3><div className="in"><ul>
          {news.map(([d, t], i) => <li key={i}><time>{d}</time> {tr(t, lang)}</li>)}
        </ul></div></div>
      </div>
    </section>
  );
}

/* ---------------- app ---------------- */
export default function App() {
  const [lang, setLangState] = useState<Lang>(() => (store.get<string>("leonida-lang", "pt") === "en" ? "en" : "pt"));
  const route = useHashRoute();
  const setLang = (l: Lang) => { setLangState(l); store.set("leonida-lang", l); };
  useEffect(() => { document.documentElement.lang = lang === "pt" ? "pt-BR" : "en"; }, [lang]);
  const page = PAGE_BY_ID[route];
  useEffect(() => { document.title = route === "main" ? "Leonida Wiki" : `${tr(page.title, lang)} | Leonida Wiki`; }, [route, lang, page]);
  return (
    <LangCtx.Provider value={lang}>
      <div className="wrap">
        <Header setLang={setLang} />
        {page.kind === "map" ? (
          <MapPage setLang={setLang} />
        ) : (
          <div className="cols">
            <Sidebar route={route} />
            <main className="page" key={route}>
              {page.kind === "main" ? <MainPage /> : <Article page={page} />}
              <Navbox />
            </main>
          </div>
        )}
        <footer className="foot">
          <p className="oss">
            <b>{lang === "pt" ? "Projeto open source." : "Open source project."}</b>{" "}
            {lang === "pt"
              ? "O código é aberto e qualquer pessoa pode ajudar: corrigir um erro, traduzir, adicionar uma página ou um lugar no mapa."
              : "The code is open and anyone can help: fix a mistake, translate, add a page or a place on the map."}{" "}
            <a href={REPO_URL} target="_blank" rel="noopener noreferrer">{lang === "pt" ? "Contribua no GitHub" : "Contribute on GitHub"}</a>
          </p>
          <p>{lang === "pt"
            ? "O Leonida Wiki é um projeto de fã, não oficial. Não tem ligação nem aval da Rockstar Games ou da Take-Two Interactive. As imagens são da Rockstar Games, servidas pelo gta.wiki."
            : "Leonida Wiki is an unofficial fan project. It is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive. Images belong to Rockstar Games, served by gta.wiki."}</p>
        </footer>
      </div>
    </LangCtx.Provider>
  );
}
