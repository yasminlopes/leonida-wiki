import { useEffect, useState } from "react";
import { CHECKLISTS } from "./checklists";
import { wikiFile } from "./content";
import { Photo, Rich, store, tr, useLang } from "./lib";

const GRADE: Record<string, { en: string; pt: string }> = {
  P: { en: "Platinum", pt: "Platina" }, G: { en: "Gold", pt: "Ouro" }, S: { en: "Silver", pt: "Prata" }, B: { en: "Bronze", pt: "Bronze" },
};

/** A list the visitor ticks off. Progress lives in localStorage under the list's own key. */
export default function Checklist({ id }: { id: string }) {
  const lang = useLang();
  const pt = lang === "pt";
  const list = CHECKLISTS[id];
  const [done, setDone] = useState(() => new Set(store.get<string[]>(list.key, [])));
  const [onlyPending, setOnlyPending] = useState(false);
  const [asking, setAsking] = useState(false);
  useEffect(() => store.set(list.key, [...done]), [done, list.key]);

  const all = list.groups.flatMap((g) => g.items);
  const count = all.filter((i) => done.has(i.id)).length;
  const toggle = (itemId: string) =>
    setDone((s) => { const n = new Set(s); if (n.has(itemId)) n.delete(itemId); else n.add(itemId); return n; });

  return (
    <div className="check">
      <div className="check-top">
        <div className="check-prog">
          <b>{count} / {all.length}</b>
          <div className="check-bar"><i style={{ width: (count / all.length) * 100 + "%" }} /></div>
        </div>
        <button type="button" className="check-btn" aria-pressed={onlyPending} onClick={() => setOnlyPending((v) => !v)}>
          {pt ? "Só o que falta" : "Only what is left"}
        </button>
        {asking ? (
          <span className="check-ask">
            {pt ? "Apagar o progresso?" : "Clear your progress?"}{" "}
            <button type="button" className="check-btn" onClick={() => { setDone(new Set()); setAsking(false); }}>{pt ? "Apagar" : "Clear"}</button>{" "}
            <button type="button" className="check-btn" onClick={() => setAsking(false)}>{pt ? "Manter" : "Keep"}</button>
          </span>
        ) : (
          <button type="button" className="check-btn" disabled={count === 0} onClick={() => setAsking(true)}>{pt ? "Recomeçar" : "Start over"}</button>
        )}
      </div>
      {list.groups.map((g, gi) => {
        const items = g.items.filter((i) => !(onlyPending && done.has(i.id)));
        const groupDone = g.items.filter((i) => done.has(i.id)).length;
        if (items.length === 0) return null;
        return (
          <section key={gi}>
            <h3 className="check-h">{tr(g.name, lang)} <span>{groupDone} / {g.items.length}</span></h3>
            <ul className="check-list">
              {items.map((i) => {
                const inputId = `${id}-${i.id}`;
                return (
                  <li key={i.id} className={done.has(i.id) ? "done" : ""}>
                    <input id={inputId} type="checkbox" checked={done.has(i.id)} onChange={() => toggle(i.id)} />
                    <label htmlFor={inputId}>
                      <span className="check-name">
                        {tr(i.t, lang)}
                        {i.tag && <em className={"grade g-" + i.tag}>{GRADE[i.tag][lang]}{i.pts ? ` · ${i.pts}G` : ""}</em>}
                      </span>
                      {i.d && <span className="check-how">{(i.where || i.tip) && <b>{pt ? "Como: " : "How: "}</b>}<Rich s={i.d} /></span>}
                    </label>
                    {(i.img || i.where || i.tip || i.video) && (
                      <div className="check-more">
                        {i.img && <span className="check-ic"><Photo src={wikiFile(i.img, 96)} alt2={wikiFile(i.img)} fallback="" alt="" /></span>}
                        <div>
                          {i.where && <p><b>{pt ? "Onde: " : "Where: "}</b><Rich s={i.where} /></p>}
                          {i.tip && <p><b>{pt ? "Dica: " : "Tip: "}</b><Rich s={i.tip} /></p>}
                          {i.video && (
                            <p><a href={"https://www.youtube.com/results?search_query=" + encodeURIComponent(i.video)} target="_blank" rel="noopener noreferrer">
                              {pt ? "Buscar vídeo no YouTube" : "Find a video on YouTube"}
                            </a></p>
                          )}
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
