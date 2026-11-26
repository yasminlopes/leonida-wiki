// Leonida Wiki: content (EN + PT). Rich text: **bold** and [[page-id|label]].
export type Lang = "en" | "pt";
export type Txt = { en: string; pt: string };
export type Text = string | Txt;

export type Card = { i: string; name: string; d: Txt; link?: string; main?: boolean; img?: string };
export type Block = {
  h?: Txt; p?: Txt; lede?: Txt; stub?: [Txt, Txt];
  table?: { head: Txt[]; rows: Text[][] };
  timeline?: { d: string; t: Txt; big?: boolean }[];
  refs?: [string, string][];
  cards?: Card[];
  /** Table of the map's places in one region, built from the map data. */
  places?: string;
  qa?: [Txt, Txt][];
  /** Spoiler warning box. */
  warn?: Txt;
};
export type Page = {
  id: string; title: Txt; kind?: "main" | "map";
  tabs?: Txt[]; note?: boolean; region?: boolean;
  info?: { i: string; ttl?: string; img?: string; wide?: boolean; rows: [Txt, Text][] };
  body?: Block[];
};

export const T = (en: string, pt: string): Txt => ({ en, pt });

export const REPO_URL = "https://github.com/yasminlopes/leonida-wiki";

// Official Rockstar art, served by gta.wiki (it allows other sites to show its images).
// Nothing from Rockstar is stored in this repository.
const WIKI = "https://gta.wiki/images/";
export const wikiImg = (file: string, width?: number) =>
  width ? `${WIKI}thumb/${file}/${width}px-${file}` : WIKI + file;
export const IMG = {
  lucia: wikiImg("LuciaCaminos-GTAVI-Portrait.png", 700),
  jason: wikiImg("JasonDuval-GTAVI-Portrait.png", 700),
  boobie: wikiImg("BoobieIke-GTAVI-Portrait.png", 400),
  drequan: wikiImg("DreQuanPriest-GTAVI-Portrait.png", 400),
  realdimez: wikiImg("RealDimez-GTAVI-Portrait.png", 400),
  raul: wikiImg("RaulBautista-GTAVI-Portrait.png", 400),
  brian: wikiImg("BrianHeder-GTAVI-Portrait.png", 400),
  cal: wikiImg("CalHampton-GTAVI-Portrait.png", 400),
  "vice-city": wikiImg("ViceCity-GTAVI-Postcard.jpg", 1400),
  "leonida-keys": wikiImg("LeonidaKeys-GTAVI-Postcard.jpg", 1400),
  grassrivers: wikiImg("Grassrivers-GTAVI-Postcard.jpg", 1400),
  "port-gellhorn": wikiImg("PortGellhorn-GTAVI-Postcard.jpg", 1400),
  ambrosia: wikiImg("Ambrosia-GTAVI-Postcard.jpg", 1400),
  "mount-kalaga": wikiImg("MountKalaga-GTAVI-Postcard.jpg", 1400),
  map: wikiImg("StateofLeonida-GTAVI-PrintableMap.jpg", 3000),
  mapThumb: wikiImg("StateofLeonida-GTAVI-PrintableMap.jpg", 600),
  hero: wikiImg("Artwork-Trailer2Thumbnail-GTAVI.jpg", 1920),
};

const STUB = T("This article is a stub.", "Este artigo é um esboço.");
const EXPAND = T("This article needs expansion.", "Este artigo precisa ser ampliado.");
const HELP = T("Help wanted.", "Precisa de ajuda.");
export const NOTE = T("This article only covers what was revealed before launch.", "Este artigo cobre só o que foi revelado antes do lançamento.");
const L_STATE = T("State", "Estado");
const L_BASED = T("Based on", "Inspirado em");
const L_TERRAIN = T("Terrain", "Terreno");
const L_TYPE = T("Type", "Tipo");
const L_ROLE = T("Role", "Papel");
const L_PARTNER = T("Partner", "Parceria");
const L_FIRST = T("First seen", "Primeira aparição");
const CHAR_TABS: Txt[] = [T("Article", "Artigo"), T("History", "Histórico"), T("Missions (spoilers)", "Missões (spoilers)")];
const TRAILER1 = T("Trailer 1 (Dec 2023)", "Trailer 1 (dez/2023)");

export const PAGES: Page[] = [
  { id: "main", kind: "main", title: T("Main Page", "Página principal") },
  { id: "map", kind: "map", title: T("Interactive map", "Mapa interativo") },

  { id: "characters", title: T("Characters", "Personagens"), body: [
    { lede: T("Category page · 8 characters revealed before launch", "Página de categoria · 8 personagens revelados antes do lançamento") },
    { p: T("Grand Theft Auto VI follows two protagonists. The people below were introduced by Rockstar in the trailers and on the official site before release. Characters met during the story are listed on their mission pages.",
           "Grand Theft Auto VI acompanha dois protagonistas. As pessoas abaixo foram apresentadas pela Rockstar nos trailers e no site oficial antes do lançamento. Quem aparece só durante a história está listado nas páginas de missão.") },
    { h: T("Protagonists", "Protagonistas") },
    { cards: [
      { i: "LC", img: IMG.lucia, main: true, name: "Lucia Caminos", link: "lucia",
        d: T("Raised to fight, she ended up in Leonida Penitentiary while protecting her family. Now out and looking for a way up.",
             "Criada pra brigar, foi parar na Penitenciária de Leonida ao proteger a família. Agora está solta e atrás de um jeito de subir na vida.") },
      { i: "JD", img: IMG.jason, main: true, name: "Jason Duval", link: "jason",
        d: T("Grew up among grifters, did a stint in the Army and now works for drug runners in the Keys. He wants an easy life and never gets one.",
             "Cresceu no meio de trambiqueiros, passou pelo Exército e hoje trabalha pra traficantes nas Keys. Quer uma vida fácil e nunca consegue.") },
    ] },
    { h: T("Supporting cast", "Elenco de apoio") },
    { cards: [
      { i: "CH", img: IMG.cal, link: "cal", name: "Cal Hampton", d: T("Jason's friend and associate. Prefers to stay home, beer in hand, listening in on Coast Guard radio and reading up on conspiracies.",
                                            "Amigo e parceiro do Jason. Prefere ficar em casa, de cerveja na mão, ouvindo o rádio da Guarda Costeira e lendo teorias da conspiração.") },
      { i: "BI", img: IMG.boobie, link: "boobie", name: "Boobie Ike", d: T("A Vice City legend who turned street money into real estate, a strip club and a recording studio.",
                                          "Lenda de Vice City que transformou dinheiro da rua em imóveis, uma casa de strip e um estúdio de gravação.") },
      { i: "DP", img: IMG.drequan, link: "drequan", name: "Dre'Quan Priest", d: T("Ambitious music manager who runs Only Raw Records with Boobie and is betting everything on his newest act.",
                                               "Empresário musical ambicioso que toca a Only Raw Records com o Boobie e está apostando tudo na contratação mais nova.") },
      { i: "RD", img: IMG.realdimez, link: "real-dimez", name: "Real Dimez", d: T("Bae-Luxe and Roxy, best friends turned rap duo, the act Dre'Quan is trying to break.",
                                          "Bae-Luxe e Roxy, melhores amigas que viraram dupla de rap, a aposta que o Dre'Quan quer estourar.") },
      { i: "RB", img: IMG.raul, link: "raul", name: "Raul Bautista", d: T("A seasoned bank robber who treats every job like a calculated risk and keeps recruiting new talent.",
                                             "Assaltante de banco experiente que trata cada trabalho como risco calculado e vive recrutando gente nova.") },
      { i: "BH", img: IMG.brian, link: "brian", name: "Brian Heder", d: T("An old-school drug runner in the Leonida Keys. Jason works for him in exchange for a place to live.",
                                           "Traficante das antigas nas Leonida Keys. O Jason trabalha pra ele em troca de um lugar pra morar.") },
    ] },
  ] },

  { id: "lucia", title: T("Lucia Caminos", "Lucia Caminos"), tabs: CHAR_TABS, note: true,
    info: { i: "LC", img: IMG.lucia, rows: [
      [L_ROLE, T("Protagonist", "Protagonista")],
      [T("Origin", "Origem"), "Liberty City"],
      [T("Lives in", "Mora em"), "[[leonida|Leonida]]"],
      [L_PARTNER, "[[jason|Jason Duval]]"],
      [T("Played by", "Interpretada por"), "Manni L. Perez"],
      [L_FIRST, TRAILER1],
      [T("Status", "Situação"), T("Recently released from prison", "Recém-saída da prisão")],
    ] },
    body: [
      { p: T("**Lucia Caminos** is one of the two protagonists of Grand Theft Auto VI. She is the first woman to lead a mainline entry in the series since the top-down games of the late 1990s.",
             "**Lucia Caminos** é uma das duas protagonistas de Grand Theft Auto VI. É a primeira mulher a liderar um jogo principal da série desde os GTAs vistos de cima, do fim dos anos 1990.") },
      { h: T("Background", "História") },
      { p: T("Her father taught her to fight almost as soon as she could walk, and life has kept swinging at her ever since. Standing up for her family is what landed her in Leonida Penitentiary. She is first seen in an orange jumpsuit, talking to a parole officer.",
             "O pai ensinou ela a brigar quase antes de ela aprender a andar, e a vida não parou de bater desde então. Defender a família foi o que levou ela pra Penitenciária de Leonida. A primeira cena mostra Lucia de macacão laranja, conversando com uma agente da condicional.") },
      { p: T("Out of prison, she wants to be smarter about the life she chooses. Her mother still lives in Liberty City, and Lucia's dream of a better life is tied to her.",
             "Fora da prisão, ela quer ser mais esperta com a vida que escolhe. A mãe dela ainda mora em Liberty City, e o sonho de Lucia de uma vida melhor passa por ela.") },
      { h: T("Relationship with Jason", "Relação com Jason") },
      { p: T("Lucia and [[jason|Jason]] are a couple who fall into crime together after a simple job goes wrong. Both trailers frame them as a modern outlaw duo who only trust each other.",
             "Lucia e [[jason|Jason]] são um casal que entra no crime junto depois que um trabalho simples dá errado. Os dois trailers mostram a dupla como foras da lei modernos que só confiam um no outro.") },
      { stub: [STUB, T("You can help Leonida Wiki by adding her mission list and outfits.", "Você pode ajudar o Leonida Wiki adicionando a lista de missões e as roupas dela.")] },
    ] },

  { id: "jason", title: T("Jason Duval", "Jason Duval"), tabs: CHAR_TABS, note: true,
    info: { i: "JD", img: IMG.jason, rows: [
      [L_ROLE, T("Protagonist", "Protagonista")],
      [T("Lives in", "Mora em"), "[[leonida-keys|Leonida Keys]]"],
      [T("Background", "Passado"), T("Army veteran", "Ex-militar do Exército")],
      [T("Works for", "Trabalha para"), "Brian Heder"],
      [L_PARTNER, "[[lucia|Lucia Caminos]]"],
      [T("Played by", "Interpretado por"), "Dylan Rourke"],
      [L_FIRST, TRAILER1],
    ] },
    body: [
      { p: T("**Jason Duval** is one of the two protagonists of Grand Theft Auto VI and Lucia's partner in crime and in life.",
             "**Jason Duval** é um dos dois protagonistas de Grand Theft Auto VI, parceiro de crime e de vida da Lucia.") },
      { h: T("Background", "História") },
      { p: T("Jason grew up surrounded by grifters and crooks. After a stint in the Army trying to shake off his troubled teens, he ended up in the [[leonida-keys|Keys]] doing the same kind of work again, this time for local drug runners. He wants an easy life, but things only get harder.",
             "Jason cresceu cercado de trambiqueiros e bandidos. Depois de uma passagem pelo Exército tentando largar a adolescência problemática, acabou nas [[leonida-keys|Keys]] fazendo o mesmo tipo de serviço, agora pra traficantes da região. Ele quer uma vida tranquila, mas tudo só piora.") },
      { p: T("He rents a place from **Brian Heder**, an old-school runner, and pays part of it by doing jobs for him. His friend **Cal Hampton** is usually nearby.",
             "Ele aluga um canto do **Brian Heder**, um traficante das antigas, e paga parte disso fazendo serviços pra ele. O amigo **Cal Hampton** costuma estar por perto.") },
      { h: T("Meeting Lucia", "Encontro com Lucia") },
      { p: T("Jason meets [[lucia|Lucia]] soon after her release. What starts as a romance turns into a partnership when they get pulled into a criminal conspiracy that stretches across [[leonida|Leonida]].",
             "Jason conhece a [[lucia|Lucia]] logo depois que ela sai da prisão. O que começa como romance vira parceria quando os dois são arrastados pra uma conspiração criminosa que se espalha por [[leonida|Leonida]].") },
      { stub: [STUB, T("You can help Leonida Wiki by adding his mission list and safehouses.", "Você pode ajudar o Leonida Wiki adicionando a lista de missões e os esconderijos dele.")] },
    ] },

  { id: "leonida", title: T("State of Leonida", "Estado de Leonida"),
    info: { i: "LE", img: IMG.mapThumb, ttl: "Leonida", rows: [
      [L_TYPE, T("Fictional U.S. state", "Estado fictício dos EUA")],
      [L_BASED, T("Florida", "Flórida")],
      [T("Largest city", "Maior cidade"), "[[vice-city|Vice City]]"],
      [T("Regions", "Regiões"), "6"],
      [T("Map", "Mapa"), T("[[map|Open the interactive map]]", "[[map|Abrir o mapa interativo]]")],
    ] },
    body: [
      { p: T("**Leonida** is the fictional state where Grand Theft Auto VI takes place. It is the series' take on Florida, with beaches, swamps, small towns and one huge neon city.",
             "**Leonida** é o estado fictício onde se passa Grand Theft Auto VI. É a versão da série para a Flórida, com praias, pântanos, cidadezinhas e uma cidade enorme de neon.") },
      { p: T("Rockstar revealed six regions before launch. Each one has its own page, and all of them are on the [[map|interactive map]]. The state is also split into [[counties|five counties]].",
             "A Rockstar revelou seis regiões antes do lançamento. Cada uma tem página própria, e todas estão no [[map|mapa interativo]]. O estado também é dividido em [[counties|cinco condados]].") },
      { table: {
        head: [T("Region", "Região"), T("Real-world parallel", "Paralelo real"), T("What it is like", "Como é")],
        rows: [
          ["[[vice-city|Vice City]]", "Miami", T("Beaches, nightclubs, Art Deco and big money. The heart of the map.", "Praia, balada, Art Déco e dinheiro grosso. O coração do mapa.")],
          ["[[leonida-keys|Leonida Keys]]", "Florida Keys", T("A chain of islands linked by bridges, full of boats, bars and smugglers. Jason's home turf.", "Ilhas ligadas por pontes, cheias de barco, bar e contrabandista. A área do Jason.")],
          ["[[grassrivers|Grassrivers]]", "Everglades", T("Wetlands with airboats, alligators and almost no law.", "Pântano com aerobarco, jacaré e quase nenhuma lei.")],
          ["[[port-gellhorn|Port Gellhorn]]", T("Florida Panhandle", "Panhandle da Flórida"), T("A faded beach town that never recovered after its glory days.", "Cidade praiana decadente que nunca se recuperou dos tempos de glória.")],
          ["[[ambrosia|Ambrosia]]", T("Central Florida farmland", "Interior agrícola da Flórida"), T("Sugar refinery country, ruled by bikers and industry.", "Terra de usina de açúcar, dominada por motoqueiros e indústria.")],
          ["[[mount-kalaga|Mount Kalaga]]", T("North Florida forests", "Florestas do norte da Flórida"), T("A national park for hunting, off-roading and hiding out.", "Parque nacional pra caçar, andar de off-road e se esconder.")],
        ] } },
      { stub: [EXPAND, T("Each region page still needs landmarks, shops and collectibles.", "Cada página de região ainda precisa de pontos de referência, lojas e colecionáveis.")] },
    ] },

  { id: "vice-city", title: T("Vice City", "Vice City"), region: true,
    info: { i: "VC", img: IMG["vice-city"], wide: true, rows: [
      [L_STATE, "[[leonida|Leonida]]"],
      [L_BASED, "Miami"],
      [T("Earlier games", "Jogos anteriores"), "GTA (1997), Vice City (2002), Vice City Stories (2006)"],
    ] },
    body: [
      { p: T("**Vice City** is the largest city in Leonida and the main urban area of Grand Theft Auto VI. It returns to the series for the first time in a modern setting, trading the 1980s look of the 2002 game for influencers, luxury cars and viral videos.",
             "**Vice City** é a maior cidade de Leonida e a principal área urbana de Grand Theft Auto VI. Ela volta pra série pela primeira vez nos dias de hoje, trocando o visual anos 80 do jogo de 2002 por influenciadores, carros de luxo e vídeos virais.") },
      { h: T("In the trailers", "Nos trailers") },
      { p: T("Both trailers show packed beaches, Ocean Drive style neon strips, nightclubs, yacht parties and a city where any public moment can end up recorded on a phone. The music scene around **Boobie Ike**, **Dre'Quan Priest** and **Real Dimez** is centred here.",
             "Os dois trailers mostram praias lotadas, avenidas de neon no estilo da Ocean Drive, baladas, festas em iate e uma cidade onde qualquer cena em público pode acabar gravada no celular. A cena musical do **Boobie Ike**, do **Dre'Quan Priest** e da dupla **Real Dimez** gira em torno daqui.") },
      { h: T("Places on the map", "Lugares no mapa") },
      { places: "vice-city" },
      { stub: [STUB, T("Neighbourhood pages are coming.", "As páginas de bairro estão a caminho.")] },
    ] },

  { id: "leonida-keys", title: T("Leonida Keys", "Leonida Keys"), region: true,
    info: { i: "LK", img: IMG["leonida-keys"], wide: true, rows: [
      [L_STATE, "[[leonida|Leonida]]"],
      [L_BASED, "Florida Keys"],
      [L_TERRAIN, T("Islands, bridges, open sea", "Ilhas, pontes, mar aberto")],
      [T("Residents", "Moradores"), "[[jason|Jason Duval]], Brian Heder, Cal Hampton"],
    ] },
    body: [
      { p: T("The **Leonida Keys** are a chain of small islands off the southern tip of [[leonida|Leonida]], linked to the mainland by long bridges over clear, shallow water. Life here runs on boats, fishing, cheap bars and tourists, with a steady side business in smuggling.",
             "As **Leonida Keys** são uma fileira de ilhotas no extremo sul de [[leonida|Leonida]], ligadas ao continente por pontes compridas sobre água rasa e cristalina. A vida aqui gira em torno de barco, pesca, bar barato e turista, com um bico constante de contrabando.") },
      { h: T("In the story", "Na história") },
      { p: T("This is where [[jason|Jason]] lives at the start of the game. He rents from **Brian Heder**, an old-school runner who has worked these waters for decades, and pays part of the rent by moving product for him. **Cal Hampton** spends his days nearby, listening in on the Coast Guard.",
             "É aqui que o [[jason|Jason]] mora no começo do jogo. Ele aluga um canto do **Brian Heder**, um traficante das antigas que trabalha nessas águas há décadas, e paga parte do aluguel levando carga pra ele. O **Cal Hampton** passa os dias por perto, escutando o rádio da Guarda Costeira.") },
      { h: T("Getting around", "Como circular") },
      { p: T("The overseas highway connects the islands by road, but boats are the fastest way between keys and the only way to reach some of them. Expect marinas, boat yards and stilt houses along the shore.",
             "A rodovia sobre o mar liga as ilhas por terra, mas o barco é o jeito mais rápido de ir de uma ilha pra outra e o único de chegar em algumas. Na costa tem marina, estaleiro e casa sobre palafita.") },
      { h: T("Places on the map", "Lugares no mapa") },
      { places: "leonida-keys" },
      { stub: [STUB, T("You can help by listing each island, marina and collectible.", "Você pode ajudar listando cada ilha, marina e colecionável.")] },
    ] },

  { id: "grassrivers", title: T("Grassrivers", "Grassrivers"), region: true,
    info: { i: "GR", img: IMG.grassrivers, wide: true, rows: [
      [L_STATE, "[[leonida|Leonida]]"],
      [L_BASED, "Everglades"],
      [L_TERRAIN, T("Wetlands, sawgrass, mangroves", "Pântano, capim, manguezal")],
      [T("Wildlife", "Fauna"), T("Alligators, wading birds", "Jacarés, aves de brejo")],
    ] },
    body: [
      { p: T("**Grassrivers** is the huge wetland that sits between [[vice-city|Vice City]] and the rest of [[leonida|Leonida]]. Slow water, tall grass and mangrove tunnels stretch for miles, broken up only by a few roads, fishing camps and roadside attractions.",
             "**Grassrivers** é o pântano enorme que fica entre [[vice-city|Vice City]] e o resto de [[leonida|Leonida]]. Água parada, capim alto e túneis de mangue se estendem por quilômetros, interrompidos só por algumas estradas, acampamentos de pesca e atrações de beira de estrada.") },
      { h: T("What to expect", "O que esperar") },
      { p: T("The trailers show airboats skimming across the marsh and alligators that are very much part of the open world. Police presence is thin out here, which makes the area popular with anyone who needs to disappear for a while.",
             "Os trailers mostram aerobarcos deslizando pelo brejo e jacarés que fazem parte de verdade do mundo aberto. A polícia quase não aparece por aqui, o que torna a região a favorita de quem precisa sumir por um tempo.") },
      { h: T("Getting around", "Como circular") },
      { p: T("Cars stay on the few highways that cross the region. To go anywhere else, use an airboat or a small boat, or fly over it.",
             "Carro só nas poucas rodovias que cortam a região. Pra ir a qualquer outro lugar, é aerobarco, barquinho ou sobrevoar.") },
      { h: T("Places on the map", "Lugares no mapa") },
      { places: "grassrivers" },
      { stub: [STUB, T("You can help by adding hunting spots, airboat rentals and hidden locations.", "Você pode ajudar adicionando pontos de caça, aluguel de aerobarco e lugares escondidos.")] },
    ] },

  { id: "port-gellhorn", title: T("Port Gellhorn", "Port Gellhorn"), region: true,
    info: { i: "PG", img: IMG["port-gellhorn"], wide: true, rows: [
      [L_STATE, "[[leonida|Leonida]]"],
      [L_BASED, T("Florida Panhandle towns", "Cidades do Panhandle da Flórida")],
      [L_TYPE, T("Coastal town", "Cidade costeira")],
      [T("Coast", "Costa"), T("Gulf side", "Lado do golfo")],
    ] },
    body: [
      { p: T("**Port Gellhorn** is a beach town on the forgotten western coast of [[leonida|Leonida]]. It was a holiday spot once. Now it is a strip of tired motels, half-empty malls, pawn shops and dead-end jobs, where the tourists stopped coming a long time ago.",
             "**Port Gellhorn** é uma cidade de praia na costa oeste esquecida de [[leonida|Leonida]]. Já foi destino de férias. Hoje é uma fileira de motel cansado, shopping meio vazio, casa de penhor e emprego sem futuro, onde os turistas pararam de vir faz tempo.") },
      { h: T("Atmosphere", "Clima") },
      { p: T("Where [[vice-city|Vice City]] is all neon and money, Port Gellhorn is the other side of the same state: faded signs, strip clubs off the highway and people trying to get by on whatever pays.",
             "Se [[vice-city|Vice City]] é neon e dinheiro, Port Gellhorn é o outro lado do mesmo estado: letreiro desbotado, casa de strip na beira da rodovia e gente se virando com o que paga as contas.") },
      { h: T("Places on the map", "Lugares no mapa") },
      { places: "port-gellhorn" },
      { stub: [STUB, T("You can help by adding businesses, motels and missions set here.", "Você pode ajudar adicionando comércios, motéis e missões que se passam aqui.")] },
    ] },

  { id: "ambrosia", title: T("Ambrosia", "Ambrosia"), region: true,
    info: { i: "AM", img: IMG.ambrosia, wide: true, rows: [
      [L_STATE, "[[leonida|Leonida]]"],
      [L_BASED, T("Inland Florida farm towns", "Cidades agrícolas do interior da Flórida")],
      [T("Economy", "Economia"), T("Sugar refining, farming", "Usina de açúcar, agricultura")],
      [T("Known for", "Conhecida por"), T("Biker gangs", "Gangues de motoqueiros")],
    ] },
    body: [
      { p: T("**Ambrosia** is the industrial heart of inland [[leonida|Leonida]], a small town built around a giant sugar refinery and the cane fields that feed it. Smokestacks, freight rail and two-lane roads set the tone.",
             "**Ambrosia** é o coração industrial do interior de [[leonida|Leonida]], uma cidadezinha que cresceu em volta de uma usina de açúcar gigante e dos canaviais que alimentam ela. Chaminé, trem de carga e estrada de mão dupla dão o tom.") },
      { h: T("Who runs it", "Quem manda") },
      { p: T("The refinery pays the bills, but biker gangs run much of what happens after dark. Expect clubhouses, roadside bars and long empty roads that are perfect for a chase.",
             "A usina paga as contas, mas são as gangues de motoqueiros que mandam em boa parte do que acontece de noite. Espere sede de motoclube, bar de beira de estrada e estrada longa e vazia, ótima pra perseguição.") },
      { h: T("Places on the map", "Lugares no mapa") },
      { places: "ambrosia" },
      { stub: [STUB, T("You can help by adding the gangs, the refinery interior and missions set here.", "Você pode ajudar adicionando as gangues, o interior da usina e as missões que se passam aqui.")] },
    ] },

  { id: "mount-kalaga", title: T("Mount Kalaga National Park", "Parque Nacional Mount Kalaga"), region: true,
    info: { i: "MK", img: IMG["mount-kalaga"], wide: true, ttl: "Mount Kalaga", rows: [
      [L_STATE, "[[leonida|Leonida]]"],
      [L_BASED, T("North Florida forests", "Florestas do norte da Flórida")],
      [L_TYPE, T("National park", "Parque nacional")],
      [T("Activities", "Atividades"), T("Hunting, fishing, off-roading", "Caça, pesca, off-road")],
    ] },
    body: [
      { p: T("**Mount Kalaga National Park** covers the wild northern part of [[leonida|Leonida]]: thick forest, rivers, trails and the highest ground in a state that is mostly flat. It is the furthest you can get from the noise of [[vice-city|Vice City]].",
             "O **Parque Nacional Mount Kalaga** cobre o norte selvagem de [[leonida|Leonida]]: mata fechada, rios, trilhas e o terreno mais alto de um estado quase todo plano. É o lugar mais longe possível do barulho de [[vice-city|Vice City]].") },
      { h: T("What to do", "O que fazer") },
      { p: T("The park is built for the outdoors side of the game: hunting and fishing, dirt trails for off-road vehicles, and remote cabins where people go when they do not want to be found.",
             "O parque é feito pro lado mais ao ar livre do jogo: caça e pesca, trilha de terra pra veículo off-road e cabana isolada pra quem não quer ser encontrado.") },
      { h: T("Places on the map", "Lugares no mapa") },
      { places: "mount-kalaga" },
      { stub: [STUB, T("You can help by mapping trails, hunting grounds and campsites.", "Você pode ajudar mapeando trilhas, áreas de caça e acampamentos.")] },
    ] },

  { id: "gameplay", title: T("Gameplay", "Jogabilidade"), body: [
    { p: T("Grand Theft Auto VI is an open-world action game played in third person. This page sums up the systems shown by Rockstar and documented by the community after launch.",
           "Grand Theft Auto VI é um jogo de ação em mundo aberto, em terceira pessoa. Esta página resume os sistemas mostrados pela Rockstar e documentados pela comunidade depois do lançamento.") },
    { h: T("Two protagonists", "Dois protagonistas") },
    { p: T("The story is told through [[lucia|Lucia]] and [[jason|Jason]]. The player can follow either character, and many jobs are planned and pulled off as a pair.",
           "A história é contada por [[lucia|Lucia]] e [[jason|Jason]]. Dá pra acompanhar qualquer um dos dois, e muitos trabalhos são planejados e executados em dupla.") },
    { h: T("Relationship status", "Relacionamento") },
    { p: T("Jason and Lucia's relationship is a system of its own. Going on dates and doing activities together shapes how close they are, and that decides whether they end up as a real couple or only as partners in crime.",
           "O relacionamento de Jason e Lucia é um sistema à parte. Sair juntos e fazer atividades em dupla muda o quanto eles são próximos, e isso decide se os dois terminam como casal de verdade ou só como parceiros de crime.") },
    { h: T("Criminal profile", "Perfil criminal") },
    { p: T("Each protagonist builds a criminal profile. How serious and how professional their crimes are changes the way the world and the story characters treat each of them.",
           "Cada protagonista constrói um perfil criminal. A gravidade dos crimes e o quanto eles são feitos com profissionalismo mudam o jeito que o mundo e os personagens da história tratam cada um.") },
    { h: T("Wanted level", "Nível de procurado") },
    { p: T("The wanted level goes from one to six stars, bringing back the sixth star. A crime only counts if someone sees it or an alarm goes off. The police then search an area drawn on the minimap, and a heat indicator shows how much attention you are drawing, so escaping takes planning.",
           "O nível de procurado vai de uma a seis estrelas, com a volta da sexta estrela. Um crime só conta se alguém vir ou se um alarme disparar. A polícia então vasculha uma área desenhada no minimapa, e um indicador de calor mostra o quanto você está chamando atenção, então fugir pede planejamento.") },
    { h: T("Vehicles and weapons", "Veículos e armas") },
    { p: T("The whole state of [[leonida|Leonida]] can be crossed by car, motorbike, boat, airboat and aircraft. Stealing a vehicle is harder than in earlier games, and vehicles run out of fuel, so gas stations matter. Weapons can be customised with engravings, tints and liveries.",
           "Todo o estado de [[leonida|Leonida]] pode ser cruzado de carro, moto, barco, aerobarco e avião. Roubar um veículo é mais difícil que nos jogos anteriores, e os veículos ficam sem combustível, então posto de gasolina importa. As armas podem ser personalizadas com gravações, cores e pinturas.") },
    { h: T("Phone and radio", "Celular e rádio") },
    { p: T("For the first time in the series the radio also plays on foot, through earbuds paired with the character's phone. The same menu has on-demand podcasts. See [[music|Music and radio]].",
           "Pela primeira vez na série o rádio também toca a pé, por fones pareados com o celular do personagem. O mesmo menu tem podcasts sob demanda. Veja [[music|Música e rádio]].") },
    { h: T("Platforms", "Plataformas") },
    { table: { head: [T("Platform", "Plataforma"), T("Status", "Situação")], rows: [
      ["PlayStation 5", T("Available since 19/11/2026, 30 fps", "Disponível desde 19/11/2026, 30 fps")],
      ["Xbox Series X|S", T("Available since 19/11/2026, 30 fps", "Disponível desde 19/11/2026, 30 fps")],
      ["PC", T("Not announced", "Não anunciado")],
    ] } },
    { h: T("What to do", "O que fazer") },
    { p: T("Beyond the [[missions|main missions]], there are [[side-missions|side missions]], [[random-events|random events]], [[collectibles|collectibles]] and a long [[completion|100% checklist]] with bank jobs, races, stunts and more.", "Além das [[missions|missões principais]], tem [[side-missions|missões secundárias]], [[random-events|eventos aleatórios]], [[collectibles|colecionáveis]] e uma longa [[completion|lista dos 100%]], com assaltos a banco, corridas, acrobacias e mais.") },
    { stub: [EXPAND, T("Heists, properties and businesses will get their own pages.", "Assaltos, propriedades e negócios vão ganhar páginas próprias.")] },
  ] },

  { id: "music", title: T("Music and radio", "Música e rádio"), body: [
    { p: T("Music is part of the plot: a chunk of the story runs through the label Only Raw Records, its manager [[drequan|Dre'Quan Priest]] and the duo [[real-dimez|Real Dimez]]. Outside the story, Leonida has 24 radio stations, two of them unlockable.",
           "A música faz parte da trama: um pedaço da história passa pela gravadora Only Raw Records, pelo empresário [[drequan|Dre'Quan Priest]] e pela dupla [[real-dimez|Real Dimez]]. Fora da história, Leonida tem 24 estações de rádio, duas delas desbloqueáveis.") },
    { h: T("Radio stations", "Estações de rádio") },
    { table: { head: [T("Station", "Estação"), T("Style", "Estilo"), T("Hosts", "Apresentação")], rows: [
      ["AfroBank FM", T("African music", "Música africana"), "Burna, Palmsy"],
      ["Back Country Radio", "Country", "MW, Delta Dawne"],
      ["CircoLoco Records Radio", "Dance", ""],
      ["Cocoteo FM", T("Latin", "Latina"), "El Martillo, La Gata"],
      ["Dirty South Classics", "Hip-hop", "Trick, Trina"],
      ["Emotion 98.3", "Soft rock", "Doug Van Dyke"],
      ["Flash FM", "Pop", "Robyn, Alex Consani"],
      ["Gloriana Blues Radio", "Blues", "Buddy Guy, Keith Richards"],
      ["Honey FM", "R&B", "Chilli, T-Boz"],
      ["Kaleidoscope FM", T("World music", "Música do mundo"), "DJ Dicky"],
      ["La Ola", T("Latin", "Latina"), "Emilio, Gloria"],
      ["Leonida Jazz Radio", T("Fusion jazz", "Jazz fusion"), "DJ Randy, DJ Stanley"],
      ["Radio On-U", "Reggae", "Adrian Sherwood"],
      ["Stockyard FM", "Pop", "PinkPantheress, The Dare"],
      ["Symphony FM", T("Classical", "Clássica"), "Yuja"],
      ["The Chamber 106.6", "Heavy metal", "Kerry King, Tom Araya, Brian Posehn"],
      ["The Wipe", T("Talk radio", "Rádio falada"), ""],
      ["V-Rock", "Rock", "The Buck, Skipper McD"],
      ["Vice City FM", "Pop", "DJ Al, Madame Brigitte"],
      ["Vice City Rap Radio", T("Modern hip-hop", "Hip-hop atual"), "DJ JT, DJ Stevie"],
      ["WKTT Talk Radio", T("Talk radio", "Rádio falada"), ""],
      ["WorldWide FM", T("World music", "Música do mundo"), "Gilles Peterson"],
      ["The Sniper of La Perle", T("Unlockable playlist (scan 4 posters)", "Playlist desbloqueável (escaneie 4 cartazes)"), "Kodak Black"],
      ["The Vault Radio", T("Unlockable (poster inside The Vault club)", "Desbloqueável (cartaz dentro da boate The Vault)"), "DJ Pretzel"],
    ] } },
    { p: T("Emotion 98.3, Flash FM, V-Rock and Vice City FM are names that come back from the older Vice City games. The Thrillbilly Mud Club also has a station that only plays around the club.",
           "Emotion 98.3, Flash FM, V-Rock e Vice City FM são nomes que voltam dos jogos antigos de Vice City. O Thrillbilly Mud Club também tem uma estação que só toca nos arredores do clube.") },
    { h: T("Albums", "Álbuns") },
    { table: { head: [T("Album", "Álbum"), T("Release", "Lançamento"), T("What it is", "O que é")], rows: [
      ["Grand Theft Auto VI: The Album", "20/11/2026", T("34 original songs, released by Atlantic Records. Artists announced include Travis Scott, Future, Metro Boomin, PinkPantheress, Morgan Wallen, Rauw Alejandro, CA7RIEL & Paco Amoroso, Keith Richards, Fred again.. and Yung Lean.", "34 músicas originais, lançado pela Atlantic Records. Entre os artistas anunciados estão Travis Scott, Future, Metro Boomin, PinkPantheress, Morgan Wallen, Rauw Alejandro, CA7RIEL & Paco Amoroso, Keith Richards, Fred again.. e Yung Lean.")],
      ["Grand Theft Auto VI: Original Score", "11/12/2026", T("50 tracks of the game's score, composed by the French duo Justice.", "50 faixas da trilha instrumental do jogo, composta pela dupla francesa Justice.")],
    ] } },
    { p: T("The launch trailer uses 'Flower In A Hurricane', by Justice, the first piece of the score to be released.",
           "O trailer de lançamento usa 'Flower In A Hurricane', do Justice, a primeira faixa da trilha a ser lançada.") },
    { refs: [["gta.wiki: Radio Stations in GTA VI", "https://gta.wiki/w/Radio_Stations_in_GTA_VI"]] },
  ] },

  { id: "editions", title: T("Editions and price", "Edições e preço"), body: [
    { p: T("Grand Theft Auto VI launched in two editions. The cover art was revealed on 18/06/2026 and pre-orders opened on 25/06/2026. Prices below are the U.S. launch prices.",
           "Grand Theft Auto VI saiu em duas edições. A capa foi revelada em 18/06/2026 e a pré-venda abriu em 25/06/2026. Os preços abaixo são os de lançamento nos EUA.") },
    { table: { head: [T("Edition", "Edição"), T("Price", "Preço"), T("Notes", "Observações")], rows: [
      [T("Standard", "Padrão"), "US$ 80", T("Base game. Can be upgraded to Ultimate later.", "Jogo base. Dá pra fazer o upgrade pra Ultimate depois.")],
      ["Ultimate", "US$ 100", T("Base game plus exclusive content spread across the story.", "Jogo base com conteúdo exclusivo espalhado pela história.")],
    ] } },
    { h: T("What the Ultimate Edition adds", "O que a Ultimate Edition traz") },
    { table: { head: [T("Type", "Tipo"), T("Content", "Conteúdo")], rows: [
      [T("Property", "Propriedade"), T("Paradise Garage, in Watson Bay, with a weapon locker and a place to stash stolen goods.", "Paradise Garage, em Watson Bay, com armário de armas e lugar pra guardar mercadoria roubada.")],
      [T("Businesses", "Negócios"), T("Electric Fang Tattoo, One-Eyed Willie's and Rideout Customs (car mod shops), Sara's Unisex Salon and the Stock 305 clothing store.", "Electric Fang Tattoo, One-Eyed Willie's e Rideout Customs (oficinas de personalização), Sara's Unisex Salon e a loja de roupas Stock 305.")],
      [T("Missions", "Missões"), T("A gang compound to raid and a side job collecting classic cars.", "Um complexo de gangue pra invadir e um trabalho paralelo de colecionar carros clássicos.")],
      [T("Extras", "Extras"), T("Five exclusive vehicles, plus outfits, hairstyles and tattoos for Jason and Lucia.", "Cinco veículos exclusivos, mais roupas, cortes de cabelo e tatuagens pra Jason e Lucia.")],
    ] } },
    { h: T("Pre-order bonus", "Bônus de pré-venda") },
    { p: T("Pre-orders came with the Vintage Vice City Pack: clothing, weapon customisation and one exclusive car, the '55 Stanier, parked at the Shore Court Garage in Ocean Beach.",
           "A pré-venda vinha com o Vintage Vice City Pack: roupas, personalização de armas e um carro exclusivo, o '55 Stanier, guardado na Shore Court Garage, em Ocean Beach.") },
    { h: T("Download and physical copies", "Download e cópia física") },
    { p: T("Pre-load started on 10/11/2026. The game takes up to 212 GB on both consoles. Retail boxes hold a download code instead of a disc and reached stores from 12/11/2026, a choice that drew complaints from collectors.",
           "O pré-download começou em 10/11/2026. O jogo ocupa até 212 GB nos dois consoles. As caixas vendidas em loja trazem um código de download no lugar do disco e chegaram a partir de 12/11/2026, escolha que gerou reclamação de colecionadores.") },
    { stub: [HELP, T("Add Brazilian prices on PlayStation Store and Microsoft Store.", "Adicione os preços brasileiros na PlayStation Store e na Microsoft Store.")] },
  ] },

  { id: "trailers", title: T("Trailers", "Trailers"), body: [
    { p: T("Rockstar showed the game in few, long-awaited videos. Each one became an event of its own.",
           "A Rockstar mostrou o jogo em poucos vídeos, todos muito esperados. Cada um virou um evento à parte.") },
    { table: { head: [T("Video", "Vídeo"), T("Date", "Data"), T("Song", "Música"), T("What it showed", "O que mostrou")], rows: [
      ["Trailer 1", "04/12/2023", "Love Is a Long Road, Tom Petty", T("Leonida, Vice City and Lucia leaving prison. Posted a day early after it leaked.", "Leonida, Vice City e Lucia saindo da prisão. Saiu um dia antes por ter vazado.")],
      ["Trailer 2", "06/05/2025", "Hot Together, The Pointer Sisters", T("Jason, the couple's story and the supporting cast.", "Jason, a história do casal e o elenco de apoio.")],
      ["An Extended Look", "27/08/2026", "", T("A 26-minute film of gameplay and cutscenes captured on PlayStation 5. It premiered on Netflix and reached YouTube six hours later.", "Um filme de 26 minutos com jogabilidade e cenas, capturado no PlayStation 5. Estreou na Netflix e chegou ao YouTube seis horas depois.")],
      [T("Launch trailer", "Trailer de lançamento"), "15/10/2026", "Flower In A Hurricane, Justice", T("The last full trailer before release.", "O último trailer completo antes do lançamento.")],
      [T("Pre-load trailer", "Trailer do pré-download"), "10/11/2026", "", T("Marked the start of the pre-load.", "Marcou o começo do pré-download.")],
    ] } },
    { p: T("Netflix said An Extended Look passed 31 million views in five days and was number one in 87 countries.",
           "A Netflix informou que An Extended Look passou de 31 milhões de visualizações em cinco dias e ficou em primeiro lugar em 87 países.") },
  ] },

  { id: "reception", title: T("Reception and sales", "Recepção e vendas"), body: [
    { h: T("Reviews", "Crítica") },
    { p: T("Reviews went live on 18/11/2026. The PlayStation 5 version reached a Metascore of 99, tying The Legend of Zelda: Ocarina of Time for the highest score on Metacritic. At launch, 118 of 147 reviews gave it a perfect score and none were mixed or negative.",
           "As análises saíram em 18/11/2026. A versão de PlayStation 5 chegou a 99 no Metacritic, empatando com The Legend of Zelda: Ocarina of Time como a maior nota do site. No lançamento, 118 de 147 análises deram nota máxima e nenhuma foi mista ou negativa.") },
    { p: T("The most common complaints were the 30 fps limit on consoles, bugs in the first days and the boxed copy without a disc.",
           "As reclamações mais comuns foram o limite de 30 fps nos consoles, os bugs dos primeiros dias e a caixa sem disco.") },
    { h: T("Sales", "Vendas") },
    { table: { head: [T("Number", "Número"), T("What it is", "O que é")], rows: [
      ["US$ 3,79 bi", T("Retail sales on day one, by Take-Two's own estimate. The company calls it a record for any entertainment release.", "Vendas no varejo no primeiro dia, pela estimativa da própria Take-Two. A empresa diz que é recorde para qualquer lançamento de entretenimento.")],
      ["32,5 mi", T("Copies sold before release, a record for pre-launch sales.", "Cópias vendidas antes do lançamento, recorde de vendas antecipadas.")],
    ] } },
    { p: T("Take-Two has not published first-week numbers or a count of copies sold on day one.",
           "A Take-Two ainda não divulgou números da primeira semana nem a contagem de cópias vendidas no primeiro dia.") },
    { h: T("Awards", "Prêmios") },
    { p: T("The game won Most Anticipated Game at The Game Awards in 2024 and 2025. In 2026 it is nominated in eight categories, including Game of the Year and Best Performance for Manni L. Perez, who plays [[lucia|Lucia]]. The ceremony is on 10/12/2026.",
           "O jogo venceu Jogo Mais Aguardado no The Game Awards em 2024 e 2025. Em 2026 está indicado em oito categorias, entre elas Jogo do Ano e Melhor Atuação para Manni L. Perez, que interpreta a [[lucia|Lucia]]. A cerimônia é em 10/12/2026.") },
    { h: T("References", "Referências") },
    { refs: [
      ["Deadline: first-day sales", "https://deadline.com/2026/11/gta6-first-day-sales-4-billion-1237230465/"],
      ["ABC News: first-day sales record", "https://abcnews.com/GMA/Culture/grand-theft-auto-vi-breaks-1st-day-sales-record/story?id=138328412"],
      ["TechPowerUp: review roundup", "https://www.techpowerup.com/354998/gta-6-review-roundup-99-on-metacritic-and-118-perfect-scores"],
      ["The Next Web: Metacritic 99", "https://thenextweb.com/news/gta-vi-metacritic-99-reviews-30fps-launch"],
      ["gta.wiki: Grand Theft Auto VI", "https://gta.wiki/w/Grand_Theft_Auto_VI"],
    ] },
  ] },

  { id: "development", title: T("Development", "Desenvolvimento"), body: [
    { p: T("Grand Theft Auto VI took more than a decade to arrive. Rockstar says early work began in 2015, under the code name Project Americas.",
           "Grand Theft Auto VI levou mais de uma década pra chegar. A Rockstar conta que os primeiros trabalhos começaram em 2015, com o codinome Project Americas.") },
    { timeline: [
      { d: "2015", t: T("Early development starts as Project Americas.", "O desenvolvimento inicial começa como Project Americas.") },
      { d: "2018", t: T("After Red Dead Redemption 2 ships, most of the team moves to the new game.", "Depois do lançamento de Red Dead Redemption 2, a maior parte da equipe passa pro jogo novo.") },
      { d: "2020", t: T("Production starts in earnest, according to Take-Two's CEO.", "A produção começa pra valer, segundo o presidente da Take-Two.") },
      { d: "04/02/2022", big: true, t: T("Rockstar confirms the next Grand Theft Auto is being made.", "A Rockstar confirma que o próximo Grand Theft Auto está sendo feito.") },
      { d: "18/09/2022", t: T("Early development footage leaks online.", "Vídeos do início do desenvolvimento vazam na internet.") },
      { d: "04/12/2023", big: true, t: T("Trailer 1 reveals the name, Leonida and Lucia.", "O Trailer 1 revela o nome, Leonida e Lucia.") },
    ] },
    { p: T("The rest of the road to launch is on the [[history|release history]] page.",
           "O resto do caminho até o lançamento está na página de [[history|histórico de lançamento]].") },
    { refs: [["gta.wiki: Grand Theft Auto VI", "https://gta.wiki/w/Grand_Theft_Auto_VI"]] },
  ] },

  { id: "history", title: T("Release history", "Histórico de lançamento"), body: [
    { p: T("More than a decade passed between Grand Theft Auto V (2013) and its sequel. These are the key dates.",
           "Mais de uma década separa Grand Theft Auto V (2013) da continuação. Estas são as datas principais.") },
    { timeline: [
      { d: "04/02/2022", t: T("Rockstar confirms a new Grand Theft Auto is in development.", "A Rockstar confirma que um novo Grand Theft Auto está em desenvolvimento.") },
      { d: "18/09/2022", t: T("A large leak of early development footage spreads online.", "Um vazamento grande de vídeos do início do desenvolvimento se espalha pela internet.") },
      { d: "04/12/2023", big: true, t: T("Trailer 1 is released a day early after leaking, revealing Leonida, Vice City and Lucia.", "O Trailer 1 sai um dia antes por ter vazado, mostrando Leonida, Vice City e Lucia.") },
      { d: "02/05/2025", t: T("First delay: from fall 2025 to 26 May 2026.", "Primeiro adiamento: do segundo semestre de 2025 para 26 de maio de 2026.") },
      { d: "06/05/2025", big: true, t: T("Trailer 2 introduces Jason and the supporting cast, and the official site opens character and region pages.", "O Trailer 2 apresenta Jason e o elenco de apoio, e o site oficial ganha páginas de personagens e regiões.") },
      { d: "06/11/2025", t: T("Second delay: from 26 May to 19 November 2026.", "Segundo adiamento: de 26 de maio para 19 de novembro de 2026.") },
      { d: "18/06/2026", t: T("Cover art revealed.", "A capa é revelada.") },
      { d: "25/06/2026", t: T("Pre-orders open, with the Standard and Ultimate editions.", "A pré-venda abre, com as edições Padrão e Ultimate.") },
      { d: "27/08/2026", big: true, t: T("An Extended Look, a 26-minute film of the game, premieres on Netflix.", "An Extended Look, um filme de 26 minutos do jogo, estreia na Netflix.") },
      { d: "15/10/2026", t: T("Launch trailer.", "Trailer de lançamento.") },
      { d: "10/11/2026", t: T("Pre-load starts.", "Começa o pré-download.") },
      { d: "18/11/2026", t: T("Reviews go live with a Metascore of 99, tying the site's all-time record.", "Saem as análises, com nota 99 no Metacritic, empate com o recorde histórico do site.") },
      { d: "19/11/2026", big: true, t: T("Worldwide launch on PlayStation 5 and Xbox Series X|S, at midnight local time.", "Lançamento mundial no PlayStation 5 e Xbox Series X|S, à meia-noite no horário local.") },
      { d: "20/11/2026", t: T("Grand Theft Auto VI: The Album is released.", "Sai o Grand Theft Auto VI: The Album.") },
    ] },
    { h: T("References", "Referências") },
    { refs: [
      ["Al Jazeera, 19/11/2026", "https://www.aljazeera.com/news/2026/11/19/grand-theft-auto-vi-launches-to-rave-reviews-after-13-year-wait"],
      ["CBS News", "https://www.cbsnews.com/news/grand-theft-auto-6-release-date-price-what-to-know/"],
      ["OpenCritic", "https://opencritic.com/news/33549/gta-6-officially-costs-80"],
      ["The Next Web", "https://thenextweb.com/news/gta-vi-metacritic-99-reviews-30fps-launch"],
    ] },
  ] },

  { id: "missions", title: T("Main missions", "Missões principais"), body: [
    { warn: T("This page lists mission names and who gives them. It does not describe what happens, but the names alone can give things away.", "Esta página lista os nomes das missões e quem passa cada uma. Não conta o que acontece, mas só os nomes já podem entregar alguma coisa.") },
    { p: T("The story has a prologue and five chapters, with 91 main missions in the community's list. Names are kept in English, as they appear in the game.", "A história tem um prólogo e cinco capítulos, com 91 missões principais na lista da comunidade. Os nomes ficam em inglês, como aparecem no jogo.") },
    { table: { head: [T("Chapter", "Capítulo"), T("Missions", "Missões")], rows: [
      ["Prologue", "1"],
      ["Chapter 1: Just Like Paradise", "21"],
      ["Chapter 2: Paradise Lost", "11"],
      ["Chapter 3: Tits Ass Drug Money", "26"],
      ["Chapter 4: Vice City, Baby", "25"],
      ["Chapter 5: Top of the World, Ma", "7"]
    ] } },
    { h: T("Chapter 1: Just Like Paradise", "Capítulo 1: Just Like Paradise") },
    { table: { head: [T("Given by", "Quem passa"), T("Missions", "Missões")], rows: [
      ["[[cal|Cal Hampton]]", "Gone Fishing, Unwanted Attention, Feng Shui"],
      ["[[brian|Brian Heder]]", "Lab Fees, Pipework, Hey Arnold!, Down to Earth, Swamped, Don Gone"],
      ["[[jason|Jason Duval]]", "Gear Up"],
      ["Joey", "Just a Scratch"],
      ["Kenton Rees", "Island Dreams"],
      ["[[lucia|Lucia Caminos]]", "Coming Home, Buck Me, Recalibration, Tourist Trap, Home Sweet Home, Discharge Time"],
      ["Donnie", "Clean Up After Donnie, Clear Skies"],
      ["Mattia Tauro", "Day Release"]
    ] } },
    { h: T("Chapter 2: Paradise Lost", "Capítulo 2: Paradise Lost") },
    { table: { head: [T("Given by", "Quem passa"), T("Missions", "Missões")], rows: [
      ["[[lucia|Lucia Caminos]]", "What's in the Bag?, Ambulance Chaser, Just Moved In, Girls' Trip"],
      ["Moses Watkins", "Moses, Daily Driver"],
      ["Dunk Porter", "Slam Dunk"],
      ["[[jason|Jason Duval]]", "Breakfast Run, Coffee Break"],
      ["Vicki", "Afternoon Delight"],
      ["[[drequan|Dre'Quan Priest]]", "Checking Out"]
    ] } },
    { h: T("Chapter 3: Tits Ass Drug Money", "Capítulo 3: Tits Ass Drug Money") },
    { table: { head: [T("Given by", "Quem passa"), T("Missions", "Missões")], rows: [
      ["[[drequan|Dre'Quan Priest]]", "Welcome to Vice City, Dealer's Choice, Top Billing, Ride or Die, Cooties"],
      ["[[jason|Jason]] / [[lucia|Lucia]]", "Dubious Provenance, Caught Slipping"],
      ["Tyrone Russo", "Tyrone, Here, Kitty Kitty"],
      ["[[boobie|Boobie Ike]]", "Boobie Time, Bricked Up"],
      ["Mia Caminos", "Mami Knows Best, South Leonida Real Estate"],
      ["[[brian|Brian Heder]]", "Meet the Heders, Company Property"],
      ["[[raul|Raul Bautista]]", "Car Service, First Impressions, Crosstown Traffic, Credit Check, Sinfrontera National Bank, Security Expert, The Cartel Heist"],
      ["Randy Kozlov", "Clonin' Keys, Makin' Gs"],
      ["Nicole Park", "Safe Word"],
      ["Andrea", "The Missing Link"],
      ["Karim", "Hidden Charges"]
    ] } },
    { h: T("Chapter 4: Vice City, Baby", "Capítulo 4: Vice City, Baby") },
    { table: { head: [T("Given by", "Quem passa"), T("Missions", "Missões")], rows: [
      ["[[raul|Raul Bautista]]", "Ocean Beach, Another Life"],
      ["Santino", "Company Cars"],
      ["Abraham Gonzalez", "Lawyer Up"],
      ["Valentina", "Party Hard"],
      ["[[jason|Jason]] / [[lucia|Lucia]]", "Heavy Lifting"],
      ["[[drequan|Dre'Quan Priest]]", "Photo/Shoot, Making Gainz, Watch It, Fresh Evidence"],
      ["Nate Bozer", "Cash Injections"],
      ["Francisco Delgado", "Amateur Hour, Dirty Work"],
      ["Andrea", "Too Much Baggage"],
      ["Andrés de León", "Adventures In Babysitting, Child's Play, Headliners"],
      ["Kordell Grant", "Power Play"],
      ["Karim", "Close Surveilance, Delivery Method, Team Building, Fully Catered, VCIA Takedown, Sunset, Starting From Zero"]
    ] } },
    { h: T("Chapter 5: Top of the World, Ma", "Capítulo 5: Top of the World, Ma") },
    { table: { head: [T("Given by", "Quem passa"), T("Missions", "Missões")], rows: [
      [T("Story", "História"), "Bird In The Hand, Taking Liberties, VC Baby, Doggie Bag, Operation Savage Glory, Protective Custody, The End Of The Road"]
    ] } },
    { p: T("Optional jobs are on the [[side-missions|side missions]] page.", "Os trabalhos opcionais estão na página de [[side-missions|missões secundárias]].") },
    { refs: [["gta.wiki: Missions in GTA VI", "https://gta.wiki/w/Missions_in_GTA_VI"]] },
  ] },

  { id: "side-missions", title: T("Side missions", "Missões secundárias"), body: [
    { warn: T("Names of optional missions and of the people who give them.", "Nomes de missões opcionais e de quem passa cada uma.") },
    { p: T("Side missions come from the Strangers & Freaks of Leonida: 23 characters with 64 jobs between them. They range from street races and stunts to hunting, diving and robbery tips.", "As missões secundárias vêm dos Strangers & Freaks de Leonida: 23 personagens com 64 trabalhos no total. Vão de corrida de rua e acrobacia a caça, mergulho e dicas de assalto.") },
    { table: { head: [T("Character", "Personagem"), T("Missions", "Missões")], rows: [
      ["Alvan West", "Gellhorn’s Missing Tourists, Missing Person"],
      ["Andy Lee-Scott", "Climbing the Cellerichain, Pay the Cellerica Fee, Peach!, Read the Label, Puff Puff Pass"],
      ["Billy", "Thrillbillies, Twist Wrist, Smash, Grab, Mall Rats, The Impaler, Hometown Heroes"],
      ["Bret Vogel", "Veteran Hunted, Bret's Hunting Decks"],
      ["[[cal|Cal Hampton]]", "Catch a Bigger Fish, Find the Lost Drugs, Ring the Bell!"],
      ["Dodo Rising", "Sisters of the Sea, Bring Out the Chimp, Twin Flames, Dodo, Rise!"],
      ["Dr. Merle", "The Final Flush"],
      ["Dunk Porter", "Dunk's Robbery Tips"],
      ["Eddie Acosta", "Attend Eddie Acosta’s Party"],
      ["Freddie", "Retest Freddie’s Defenses"],
      ["Kenton Rees", "Search the Dive Sites, Maritime Disputes"],
      ["Kirk", "Skunk Apeology 101, Search for Tree Effigies, Advanced Skunk Apeonomics"],
      ["Kyle McKittrick", "Aerial Application, Hazardous Materials, Buddy?"],
      ["Moses Watkins", "Steal Vehicles for Moses, Collect Moses' Gift"],
      ["Papa AudaCity", "The Unknown Stuntman, Trial by Tire, Quit Your Job, Sell Your House, AudaCity Stunts, Catching a Whale, The AudaCity"],
      ["Pilot Pete", "The Last Mile: Passing the Torch, The Last Mile: Backseat Pilot, Hostile Takeover, Stormy Weather, Over and Out"],
      ["Randy Kozlov", "Randy's Wish List, ¡Dale Mamba!, Delivery Day"],
      ["Scarlet", "Scarlet Sun"],
      ["Shayna", "This is a Free Call From..."],
      ["Shirley Baker", "Get Shirley's Rum, Steal the Scooter"],
      ["Tyrone Russo", "Take Out Kitty Litter, Spin On This, Tyrone's Robbery Tips"],
      ["Yago Jiménez", "Join a Street Race, Bumper to Bumper, Race Against Yago, Brother to Brother"],
      ["Yasmani", "Yasmani's Jewelry Jobs, Yasmani's ATM Jobs, Yasmani's Payday Loans Jobs, Tail the Security Van"]
    ] } },
    { p: T("Shorter encounters that pop up by chance are on the [[random-events|random events]] page.", "Os encontros mais curtos, que aparecem por acaso, estão na página de [[random-events|eventos aleatórios]].") },
    { refs: [["gta.wiki: Missions in GTA VI", "https://gta.wiki/w/Missions_in_GTA_VI"]] },
  ] },

  { id: "random-events", title: T("Random events", "Eventos aleatórios"), body: [
    { p: T("Random events are encounters that show up by chance while you move around [[leonida|Leonida]]. They are not on the map beforehand: you run into them.",
           "Eventos aleatórios são encontros que aparecem por acaso enquanto você anda por [[leonida|Leonida]]. Eles não ficam marcados no mapa antes: você esbarra neles.") },
    { h: T("How they work", "Como funcionam") },
    { p: T("Most of them put a choice in your hands: help the person in front of you or take advantage of the situation. Some are a short conversation with a few possible answers. Others turn into a small mission with several steps and more than one ending.",
           "A maioria coloca uma escolha na sua mão: ajudar a pessoa na sua frente ou tirar proveito da situação. Alguns são uma conversa curta com algumas respostas possíveis. Outros viram uma pequena missão com várias etapas e mais de um final.") },
    { p: T("What you do in them feeds each protagonist's criminal profile. See [[gameplay|Gameplay]].",
           "O que você faz neles alimenta o perfil criminal de cada protagonista. Veja [[gameplay|Jogabilidade]].") },
    { stub: [HELP, T("Found a random event? Add where it happens and what the choices are.", "Achou um evento aleatório? Adicione onde ele acontece e quais são as escolhas.")] },
    { refs: [["gta.wiki: Random Events in GTA VI", "https://gta.wiki/w/Random_Events_in_GTA_VI"]] },
  ] },

  { id: "collectibles", title: T("Collectibles", "Colecionáveis"), body: [
    { p: T("Leonida is full of things to find. Most of them count towards [[completion|100% completion]], and some unlock looks, music or money.",
           "Leonida é cheia de coisa pra achar. A maioria conta pros [[completion|100% do jogo]], e algumas liberam visual, música ou dinheiro.") },
    { table: { head: [T("Collectible", "Colecionável"), T("How many", "Quantos"), T("What it is", "O que é")], rows: [
      [T("Card sets", "Coleções de cartas"), "18", T("480 cards in sets of 18 to 36. A card only counts after you sell it at a pawn shop.", "480 cartas em coleções de 18 a 36. A carta só conta depois de vendida numa casa de penhor.")],
      [T("Magazines, books and comics", "Revistas, livros e quadrinhos"), "27", T("Things to read around the state. Some point to hunting and fishing spots.", "Leituras espalhadas pelo estado. Algumas indicam pontos de caça e de pesca.")],
      [T("Book swaps", "Trocas de livros"), "7", T("Little libraries with books by H. C. Griggs. They count together with the magazines.", "Estantes de troca com livros de H. C. Griggs. Contam junto com as revistas.")],
      [T("Magazine tattoos", "Tatuagens de revista"), "10", T("Magazines that unlock new tattoo designs for Jason and Lucia.", "Revistas que liberam desenhos novos de tatuagem pra Jason e Lucia.")],
      [T("Magazine styles", "Estilos de revista"), "12", T("Hair and makeup for Lucia (7) and looks for Jason (5).", "Cabelo e maquiagem pra Lucia (7) e visuais pro Jason (5).")],
      [T("Luxury watches", "Relógios de luxo"), "13", T("Each watch is in a different place for Jason and for Lucia.", "Cada relógio fica num lugar diferente pro Jason e pra Lucia.")],
      [T("Unique playlists", "Playlists únicas"), "2", T("Scan 5 posters to unlock two radio playlists. See [[music|Music and radio]].", "Escaneie 5 cartazes pra liberar duas playlists de rádio. Veja [[music|Música e rádio]].")],
      [T("WAiNK scans", "Scans do WAiNK"), "100+", T("Places, curiosities and sculptures to scan with the WAiNK phone app.", "Lugares, curiosidades e esculturas pra escanear com o aplicativo WAiNK do celular.")],
      [T("Cocaine flamingos", "Flamingos de cocaína"), "125", T("Fake flamingos to destroy. The right ones have a white and black beak.", "Flamingos falsos pra destruir. Os certos têm o bico branco e preto.")],
      [T("Underwater discoveries", "Descobertas submarinas"), "33", T("Finds at the bottom of the sea, reached by diving.", "Achados no fundo do mar, alcançados mergulhando.")],
      [T("Meditation spots", "Pontos de meditação"), "18", T("Quiet places to stop and meditate.", "Lugares tranquilos pra parar e meditar.")],
    ] } },
    { p: T("The counts for tattoos, styles and watches are the ones listed by the community so far and may grow.",
           "As contagens de tatuagens, estilos e relógios são as listadas pela comunidade até agora e podem crescer.") },
    { h: T("Card sets", "Coleções de cartas") },
    { p: T("Each card has a rarity, shown by its colour, and is worth from US$ 20 to more than US$ 1,000. Some cards repeat in different places. These are the 18 sets:",
           "Cada carta tem uma raridade, mostrada pela cor, e vale de US$ 20 a mais de US$ 1.000. Algumas cartas se repetem em lugares diferentes. Estas são as 18 coleções:") },
    { table: { head: [T("Theme", "Tema"), T("Sets", "Coleções")], rows: [
      [T("Vice City teams", "Times de Vice City"), "Vice City Flamingos, Vice City Narcos, Vice City Manatees, Vice City Club De Fútbol"],
      [T("Liberty City teams", "Times de Liberty City"), "Liberty City Swingers, Liberty City Penetrators, Liberty City Wrath"],
      [T("Los Santos teams", "Times de Los Santos"), "Los Santos Corkers, Los Santos Panic, Los Santos Pounders"],
      [T("Shows and clubs", "Programas e clubes"), "Backyard Wrestling, America's Next Top Hooker, Delights Dancers, Jack of Hearts Dancers, Nine1Nine Dancers"],
      [T("Comics", "Quadrinhos"), "The Legends of Ratface, Right Wing: America's Hero, Ed Comics Universe"],
    ] } },
    { h: T("Magazines and books", "Revistas e livros") },
    { p: T("Most magazines can be found in more than one place, and reading each one once is enough. The game does not mark which ones you have already read, so keeping your own list helps.",
           "A maioria das revistas aparece em mais de um lugar, e ler cada uma uma vez já basta. O jogo não marca quais você já leu, então vale manter a sua própria lista.") },
    { refs: [
      ["gta.wiki: Collectible Card Sets", "https://gta.wiki/w/Collectible_Card_Sets"],
      ["gta.wiki: Magazines, Books & Comics", "https://gta.wiki/w/Magazines,_Books_%26_Comics"],
      ["gta.wiki: 100% Completion in GTA VI", "https://gta.wiki/w/100%25_Completion_in_GTA_VI"],
    ] },
  ] },

  { id: "completion", title: T("100% completion", "100% do jogo"), body: [
    { p: T("The 100% checklist opens after you finish the story, in the Progress menu. Completing it gives the trophy A Long Road. Content you can miss for good does not count, so you can always get there.",
           "A lista dos 100% abre depois que você termina a história, no menu de Progresso. Completar tudo dá o troféu A Long Road. Conteúdo que dá pra perder de vez não conta, então sempre dá pra chegar lá.") },
    { h: T("Story and jobs", "História e trabalhos") },
    { table: { head: [T("Task", "Tarefa"), T("Needed", "Precisa")], rows: [
      [T("Main story", "História principal"), T("Finish it", "Terminar")],
      [T("Optional tasks", "Tarefas opcionais"), "100"],
      [T("Gang operations", "Operações de gangue"), "39 / 39"],
      [T("Bank jobs", "Assaltos a banco"), "22 / 22"],
      [T("Payday loan jobs", "Assaltos a financeiras"), "7 / 7"],
      [T("Smash and grabs", "Arrombamentos de vitrine"), "34 / 35"],
      [T("Stick-ups", "Assaltos a comércio"), "50 / 91"],
      [T("Vaults", "Cofres"), "8 / 8"],
      [T("Vehicles fenced", "Veículos repassados"), "US$ 200.000"],
      [T("Narcotics fenced", "Drogas repassadas"), "US$ 100.000"],
      [T("Jewelry fenced", "Joias repassadas"), "US$ 100.000"],
      [T("Marked bills fenced", "Notas marcadas repassadas"), "US$ 250.000"],
    ] } },
    { h: T("Exploration and activities", "Exploração e atividades") },
    { table: { head: [T("Task", "Tarefa"), T("Needed", "Precisa")], rows: [
      [T("Card sets", "Coleções de cartas"), "15 / 18"],
      [T("Magazines, books and comics", "Revistas, livros e quadrinhos"), "30 / 34"],
      [T("WAiNK scans", "Scans do WAiNK"), "100"],
      [T("Cocaine flamingos", "Flamingos de cocaína"), "100 / 125"],
      [T("Unique playlists", "Playlists únicas"), "2 / 2"],
      [T("Styles", "Estilos"), "70 / 79"],
      [T("Underwater discoveries", "Descobertas submarinas"), "33 / 33"],
      [T("Meditation spots", "Pontos de meditação"), "15 / 18"],
      [T("Kenton's sets", "Conjuntos do Kenton"), "5 / 7"],
      [T("Unique races", "Corridas únicas"), "30 / 40"],
      [T("Race challenges with gold", "Desafios de corrida com ouro"), "10 / 13"],
      [T("Shooting range challenges with gold", "Desafios de tiro com ouro"), "42 / 42"],
      [T("Drone time trials", "Contrarrelógios de drone"), "42 / 42"],
      [T("Stunts", "Acrobacias"), "300 / 397"],
      [T("Challenges", "Desafios"), "70 / 80"],
      [T("Bret's target decks", "Baralhos de alvos do Bret"), "15 / 15"],
      [T("Basketball hoops", "Cestas de basquete"), "90 / 100"],
      [T("Pool opponents", "Adversários de sinuca"), "5 / 7"],
      [T("Mini golf courses", "Campos de minigolfe"), "2 / 3"],
      [T("Video games", "Videogames"), "4 / 4"],
    ] } },
    { p: T("The 397 stunts are 130 stunt jumps, 202 flights under bridges, 40 knife flights and 25 base jumps.",
           "As 397 acrobacias são 130 saltos, 202 voos por baixo de pontes, 40 voos de lado e 25 saltos de paraquedas.") },
    { h: T("Discovery", "Descobertas") },
    { table: { head: [T("Task", "Tarefa"), T("Needed", "Precisa")], rows: [
      [T("Vehicles scanned", "Veículos escaneados"), "200 / 277"],
      [T("Standard weapons found", "Armas padrão encontradas"), "50 / 66"],
      [T("Animals studied", "Animais estudados"), "100 / 255"],
    ] } },
    { refs: [["gta.wiki: 100% Completion in GTA VI", "https://gta.wiki/w/100%25_Completion_in_GTA_VI"]] },
  ] },

  { id: "faq", title: T("Frequently asked questions", "Perguntas frequentes"), body: [
    { qa: [
      [T("When did it come out?", "Quando saiu?"), T("On 19 November 2026, at midnight local time in each country.", "Em 19 de novembro de 2026, à meia-noite no horário local de cada país.")],
      [T("Which platforms?", "Em quais plataformas?"), T("PlayStation 5 and Xbox Series X|S. A PC version has not been announced.", "PlayStation 5 e Xbox Series X|S. Uma versão de PC não foi anunciada.")],
      [T("How much does it cost?", "Quanto custa?"), T("US$ 80 for the Standard Edition and US$ 100 for the Ultimate Edition, at U.S. launch prices. See [[editions|Editions and price]].", "US$ 80 na Edição Padrão e US$ 100 na Ultimate, nos preços de lançamento dos EUA. Veja [[editions|Edições e preço]].")],
      [T("How much space does it need?", "Quanto espaço ocupa?"), T("Up to 212 GB on both consoles.", "Até 212 GB nos dois consoles.")],
      [T("Does the box come with a disc?", "A caixa vem com disco?"), T("No. Retail boxes hold a download code.", "Não. As caixas vendidas em loja trazem um código de download.")],
      [T("What frame rate does it run at?", "Roda a quantos quadros por segundo?"), T("30 fps on consoles at launch.", "30 fps nos consoles no lançamento.")],
      [T("Who do I play as?", "Com quem eu jogo?"), T("With [[lucia|Lucia Caminos]] and [[jason|Jason Duval]], a couple pulled into a conspiracy that crosses the state.", "Com [[lucia|Lucia Caminos]] e [[jason|Jason Duval]], um casal arrastado pra uma conspiração que atravessa o estado.")],
      [T("Where is it set?", "Onde se passa?"), T("In [[leonida|Leonida]], a state based on Florida, with [[vice-city|Vice City]] as its big city.", "Em [[leonida|Leonida]], um estado inspirado na Flórida, com [[vice-city|Vice City]] como a cidade grande.")],
      [T("How many stars does the wanted level have?", "Quantas estrelas tem o nível de procurado?"), T("Six. See [[gameplay|Gameplay]].", "Seis. Veja [[gameplay|Jogabilidade]].")],
      [T("How many radio stations are there?", "Quantas rádios tem?"), T("24, two of them unlockable. See [[music|Music and radio]].", "24, duas delas desbloqueáveis. Veja [[music|Música e rádio]].")],
      [T("Does this wiki have spoilers?", "Este wiki tem spoiler?"), T("Character and place pages only cover what Rockstar showed before launch. The [[missions|mission]] pages list mission names, with a warning at the top, and do not tell the plot.", "As páginas de personagens e lugares cobrem só o que a Rockstar mostrou antes do lançamento. As páginas de [[missions|missões]] listam os nomes das missões, com aviso no topo, e não contam o enredo.")],
    ] },
  ] },

  { id: "cast", title: T("Voice cast", "Elenco de vozes"), body: [
    { p: T("Rockstar rarely announces its actors before release. The names below are the ones the community lists from the game's credits.",
           "A Rockstar quase nunca anuncia os atores antes do lançamento. Os nomes abaixo são os que a comunidade lista a partir dos créditos do jogo.") },
    { table: { head: [T("Character", "Personagem"), T("Actor", "Ator ou atriz")], rows: [
      ["[[lucia|Lucia Caminos]]", "Manni L. Perez"],
      ["[[jason|Jason Duval]]", "Dylan Rourke"],
      ["[[cal|Cal Hampton]]", "Bobby Moynihan"],
      ["[[boobie|Boobie Ike]]", "Mike Forbs"],
      ["[[drequan|Dre'Quan Priest]]", "Naiqui Macabroad"],
      ["[[raul|Raul Bautista]]", "Manny Perez"],
      ["[[brian|Brian Heder]]", "Stephen Root"],
    ] } },
    { p: T("Manni L. Perez is nominated for Best Performance at The Game Awards 2026.",
           "Manni L. Perez está indicada a Melhor Atuação no The Game Awards 2026.") },
    { refs: [["gta.wiki: Characters", "https://gta.wiki/w/Lucia_Caminos"]] },
  ] },

  { id: "cal", title: T("Cal Hampton", "Cal Hampton"), tabs: CHAR_TABS, note: true,
    info: { i: "CH", img: IMG.cal, rows: [
      [L_ROLE, T("Jason's friend and partner", "Amigo e parceiro do Jason")],
      [T("Lives in", "Mora em"), "[[leonida-keys|Leonida Keys]]"],
      [T("Works for", "Trabalha para"), "[[brian|Brian Heder]]"],
      [T("Played by", "Interpretado por"), "Bobby Moynihan"],
      [L_FIRST, T("Trailer 2 (May 2025)", "Trailer 2 (mai/2025)")],
    ] },
    body: [
      { p: T("**Cal Hampton** is [[jason|Jason]]'s best friend and works alongside him for [[brian|Brian Heder]] in the Keys.",
             "**Cal Hampton** é o melhor amigo do [[jason|Jason]] e trabalha ao lado dele pro [[brian|Brian Heder]] nas Keys.") },
      { h: T("Who he is", "Quem é") },
      { p: T("Cal is happiest at home, with a beer in his hand, listening in on Coast Guard radio and going down conspiracy rabbit holes. He trusts almost nothing he hears from official sources.",
             "O Cal é mais feliz em casa, de cerveja na mão, escutando o rádio da Guarda Costeira e mergulhando em teoria da conspiração. Ele não confia em quase nada que vem de fonte oficial.") },
      { p: T("Jason keeps trying to pull him out into the world. Cal thinks life at the quiet end of the country suits him fine.",
             "O Jason vive tentando arrastar ele pro mundo. O Cal acha que a vida no cantinho sossegado do país está ótima.") },
      { stub: [STUB, T("You can help by adding the missions he appears in.", "Você pode ajudar adicionando as missões em que ele aparece.")] },
    ] },

  { id: "boobie", title: T("Boobie Ike", "Boobie Ike"), tabs: CHAR_TABS, note: true,
    info: { i: "BI", img: IMG.boobie, rows: [
      [L_ROLE, T("Businessman and local legend", "Empresário e lenda local")],
      [T("Based in", "Atua em"), "[[vice-city|Vice City]]"],
      [T("Businesses", "Negócios"), T("Real estate, strip club, Only Raw Records", "Imóveis, casa de strip, Only Raw Records")],
      [T("Partner", "Sócio"), "[[drequan|Dre'Quan Priest]]"],
      [T("Played by", "Interpretado por"), "Mike Forbs"],
    ] },
    body: [
      { p: T("**Boobie Ike** is a [[vice-city|Vice City]] legend who turned his years on the street into a legitimate empire.",
             "**Boobie Ike** é uma lenda de [[vice-city|Vice City]] que transformou os anos de rua num império dentro da lei.") },
      { h: T("Who he is", "Quem é") },
      { p: T("His money now sits in real estate, a strip club and a recording studio. He is all smiles with everybody, right up to the moment the talk turns to business.",
             "O dinheiro dele hoje está em imóveis, numa casa de strip e num estúdio de gravação. Ele é só sorriso com todo mundo, até a hora em que a conversa vira negócio.") },
      { p: T("With [[drequan|Dre'Quan Priest]] he runs the label Only Raw Records, which is betting on the duo [[real-dimez|Real Dimez]].",
             "Com o [[drequan|Dre'Quan Priest]] ele toca a gravadora Only Raw Records, que aposta na dupla [[real-dimez|Real Dimez]].") },
      { stub: [STUB, T("You can help by adding his businesses on the map.", "Você pode ajudar adicionando os negócios dele no mapa.")] },
    ] },

  { id: "drequan", title: T("Dre'Quan Priest", "Dre'Quan Priest"), tabs: CHAR_TABS, note: true,
    info: { i: "DP", img: IMG.drequan, rows: [
      [L_ROLE, T("Music manager", "Empresário musical")],
      [T("Based in", "Atua em"), "[[vice-city|Vice City]]"],
      [T("Label", "Gravadora"), "Only Raw Records"],
      [T("Partner", "Sócio"), "[[boobie|Boobie Ike]]"],
      [T("Played by", "Interpretado por"), "Naiqui Macabroad"],
    ] },
    body: [
      { p: T("**Dre'Quan Priest** runs Only Raw Records with [[boobie|Boobie Ike]] and manages the duo [[real-dimez|Real Dimez]].",
             "**Dre'Quan Priest** toca a Only Raw Records com o [[boobie|Boobie Ike]] e empresaria a dupla [[real-dimez|Real Dimez]].") },
      { h: T("Who he is", "Quem é") },
      { p: T("Dre'Quan was always more of a hustler than a gangster. He sold on the street to pay the bills, but what he wanted was music.",
             "O Dre'Quan sempre foi mais do corre que do crime. Vendia na rua pra pagar as contas, mas o que ele queria mesmo era música.") },
      { p: T("With Real Dimez signed, he wants to take his artists out of the strip clubs and onto bigger stages.",
             "Com a Real Dimez contratada, ele quer tirar os artistas dele das casas de strip e levar pra palcos maiores.") },
      { stub: [STUB, T("You can help by adding the Only Raw Records missions.", "Você pode ajudar adicionando as missões da Only Raw Records.")] },
    ] },

  { id: "real-dimez", title: T("Real Dimez", "Real Dimez"), tabs: CHAR_TABS, note: true,
    info: { i: "RD", img: IMG.realdimez, rows: [
      [L_ROLE, T("Rap duo", "Dupla de rap")],
      [T("Members", "Integrantes"), "Bae-Luxe, Roxy"],
      [T("From", "De"), "[[vice-city|Vice City]]"],
      [T("Label", "Gravadora"), "Only Raw Records"],
      [T("Manager", "Empresário"), "[[drequan|Dre'Quan Priest]]"],
    ] },
    body: [
      { p: T("**Real Dimez** is the rap duo of Bae-Luxe and Roxy, friends since school and the big bet of Only Raw Records.",
             "**Real Dimez** é a dupla de rap de Bae-Luxe e Roxy, amigas desde a escola e a grande aposta da Only Raw Records.") },
      { h: T("Who they are", "Quem são") },
      { p: T("The two started out shaking down small-time dealers and then turned that attitude into rhymes and a social media following. An early single with a local rapper showed they could chart.",
             "As duas começaram arrancando dinheiro de traficante pequeno e depois transformaram essa atitude em rima e em seguidores nas redes. Um single antigo com um rapper da cidade mostrou que elas conseguem emplacar.") },
      { p: T("After time apart, they are back together and want the hit that takes them out of the neighbourhood for good.",
             "Depois de um tempo separadas, estão juntas de novo e querem o sucesso que tira as duas do bairro de vez.") },
      { stub: [STUB, T("You can help by listing their songs on the in-game radio.", "Você pode ajudar listando as músicas delas no rádio do jogo.")] },
    ] },

  { id: "raul", title: T("Raul Bautista", "Raul Bautista"), tabs: CHAR_TABS, note: true,
    info: { i: "RB", img: IMG.raul, rows: [
      [L_ROLE, T("Bank robber", "Assaltante de banco")],
      [T("Specialty", "Especialidade"), T("High-risk jobs", "Trabalhos de alto risco")],
      [T("Played by", "Interpretado por"), "Manny Perez"],
      [L_FIRST, T("Trailer 2 (May 2025)", "Trailer 2 (mai/2025)")],
    ] },
    body: [
      { p: T("**Raul Bautista** is a veteran bank robber who is always looking for people willing to take bigger risks for bigger rewards.",
             "**Raul Bautista** é um assaltante de banco veterano que vive procurando gente disposta a correr mais risco por uma recompensa maior.") },
      { h: T("Who he is", "Quem é") },
      { p: T("Confident, charming and sharp, Raul plans carefully and still pushes his crews further every time. His recklessness raises the stakes for everyone around him.",
             "Confiante, charmoso e esperto, o Raul planeja com cuidado e mesmo assim empurra a equipe mais longe a cada vez. A ousadia dele aumenta o risco pra todo mundo em volta.") },
      { stub: [STUB, T("You can help by adding the heists he runs.", "Você pode ajudar adicionando os assaltos que ele comanda.")] },
    ] },

  { id: "brian", title: T("Brian Heder", "Brian Heder"), tabs: CHAR_TABS, note: true,
    info: { i: "BH", img: IMG.brian, rows: [
      [L_ROLE, T("Drug runner", "Traficante")],
      [T("Lives in", "Mora em"), "[[leonida-keys|Leonida Keys]]"],
      [T("Front", "Fachada"), T("Boat yard", "Estaleiro")],
      [T("Tenant", "Inquilino"), "[[jason|Jason Duval]]"],
      [T("Played by", "Interpretado por"), "Stephen Root"],
    ] },
    body: [
      { p: T("**Brian Heder** is an old-school smuggler from the golden days of drug running in the [[leonida-keys|Keys]].",
             "**Brian Heder** é um contrabandista das antigas, dos tempos de ouro do tráfico nas [[leonida-keys|Keys]].") },
      { h: T("Who he is", "Quem é") },
      { p: T("He still moves product through his boat yard, which he runs with his third wife, Lori. These days he prefers to let younger people take the risks.",
             "Ele ainda passa mercadoria pelo estaleiro que toca com a terceira esposa, a Lori. Hoje prefere deixar os mais novos correrem o risco.") },
      { p: T("[[jason|Jason]] lives in one of his properties without paying rent, as long as he helps with local collections and shows up when Brian calls.",
             "O [[jason|Jason]] mora numa das propriedades dele sem pagar aluguel, desde que ajude nas cobranças da região e apareça quando o Brian chama.") },
      { stub: [STUB, T("You can help by adding his boat yard on the map.", "Você pode ajudar adicionando o estaleiro dele no mapa.")] },
    ] },

  { id: "counties", title: T("Counties of Leonida", "Condados de Leonida"), body: [
    { p: T("The official map splits [[leonida|Leonida]] into five counties. The six regions Rockstar presented before launch sit inside them.",
           "O mapa oficial divide [[leonida|Leonida]] em cinco condados. As seis regiões que a Rockstar apresentou antes do lançamento ficam dentro deles.") },
    { table: { head: [T("County", "Condado"), T("Where", "Onde"), T("Towns and areas", "Cidades e áreas")], rows: [
      ["Vice-Dale County", T("Southeast", "Sudeste"), T("[[vice-city|Vice City]], Vice Beach, Hamlet, Bluegrass, the airport (VCIA)", "[[vice-city|Vice City]], Vice Beach, Hamlet, Bluegrass, o aeroporto (VCIA)")],
      ["Leonard County", T("East", "Leste"), T("Belville, Waning Sands, Lake Leonida, Vinewood Beach", "Belville, Waning Sands, Lago Leonida, Vinewood Beach")],
      ["Kelly County", T("West and centre", "Oeste e centro"), T("[[ambrosia|Ambrosia]], [[port-gellhorn|Port Gellhorn]], Draper Island, Frogswater, Emerald Springs", "[[ambrosia|Ambrosia]], [[port-gellhorn|Port Gellhorn]], Draper Island, Frogswater, Emerald Springs")],
      ["Lummox County", T("North", "Norte"), T("Bonanza, Grayson, Millport, Moreau, [[mount-kalaga|Mount Kalaga National Park]]", "Bonanza, Grayson, Millport, Moreau, [[mount-kalaga|Parque Nacional Mount Kalaga]]")],
      ["Mariana County", T("South and the Keys", "Sul e as Keys"), T("Capri, Watson Bay, [[grassrivers|Grassrivers]], Key Lento, Southwind, the [[leonida-keys|Leonida Keys]]", "Capri, Watson Bay, [[grassrivers|Grassrivers]], Key Lento, Southwind, as [[leonida-keys|Leonida Keys]]")],
    ] } },
    { p: T("Every town and landmark is on the [[map|interactive map]].", "Todas as cidades e pontos de referência estão no [[map|mapa interativo]].") },
  ] },
];

export const NAV: { h: Txt; ids: string[] }[] = [
  { h: T("Navigation", "Navegação"), ids: ["main", "map", "faq"] },
  { h: T("The game", "O jogo"), ids: ["gameplay", "missions", "side-missions", "random-events", "collectibles", "completion", "music", "editions", "trailers", "reception", "history", "development"] },
  { h: T("People", "Pessoas"), ids: ["characters", "lucia", "jason", "cal", "boobie", "drequan", "real-dimez", "raul", "brian", "cast"] },
  { h: T("Places", "Lugares"), ids: ["leonida", "counties", "vice-city", "leonida-keys", "grassrivers", "port-gellhorn", "ambrosia", "mount-kalaga"] },
];
