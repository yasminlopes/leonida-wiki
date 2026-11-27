import { Photo, tr, useLang } from "./lib";
import { STATIONS, spotifySearch } from "./radio";

/** Every radio station with its icon, hosts and the full track list. Songs open a Spotify search. */
export default function RadioList() {
  const lang = useLang();
  const pt = lang === "pt";
  const total = STATIONS.reduce((n, s) => n + s.songs.length, 0);
  return (
    <div className="radios">
      <p className="lede">{pt ? `${total} músicas catalogadas` : `${total} songs catalogued`}</p>
      {STATIONS.map((s) => (
        <article className="radio" key={s.name}>
          <div className="radio-ic"><Photo src={s.icon} fallback={s.name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase()} alt={s.name} /></div>
          <div className="radio-body">
            <h3>{s.name}</h3>
            <p className="radio-meta">{tr(s.style, lang)}{s.hosts ? (pt ? " · Apresentação: " : " · Hosts: ") + s.hosts : ""}</p>
            <a className="radio-spot" href={spotifySearch("GTA VI " + s.name, "playlists")} target="_blank" rel="noopener noreferrer">
              {pt ? "Buscar playlist no Spotify" : "Find the playlist on Spotify"}
            </a>
            {s.songs.length > 0 ? (
              <details>
                <summary>{pt ? `Ver as ${s.songs.length} músicas` : `See the ${s.songs.length} songs`}</summary>
                <ol className="songs">
                  {s.songs.map(([artist, title, year], i) => (
                    <li key={i}>
                      <a href={spotifySearch(artist + " " + title)} target="_blank" rel="noopener noreferrer">{title}</a>
                      <span> · {artist}{year ? " · " + year : ""}</span>
                    </li>
                  ))}
                </ol>
              </details>
            ) : (
              <p className="radio-meta">{pt ? "Rádio de conversa, sem lista de músicas." : "Talk station, no song list."}</p>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
