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
      { i: "CH", img: IMG.cal, name: "Cal Hampton", d: T("Jason's friend and associate. Prefers to stay home, beer in hand, listening in on Coast Guard radio and reading up on conspiracies.",
                                            "Amigo e parceiro do Jason. Prefere ficar em casa, de cerveja na mão, ouvindo o rádio da Guarda Costeira e lendo teorias da conspiração.") },
      { i: "BI", img: IMG.boobie, name: "Boobie Ike", d: T("A Vice City legend who turned street money into real estate, a strip club and a recording studio.",
                                          "Lenda de Vice City que transformou dinheiro da rua em imóveis, uma casa de strip e um estúdio de gravação.") },
      { i: "DP", img: IMG.drequan, name: "Dre'Quan Priest", d: T("Ambitious music manager who runs Only Raw Records with Boobie and is betting everything on his newest act.",
                                               "Empresário musical ambicioso que toca a Only Raw Records com o Boobie e está apostando tudo na contratação mais nova.") },
      { i: "RD", img: IMG.realdimez, name: "Real Dimez", d: T("Bae-Luxe and Roxy, best friends turned rap duo, the act Dre'Quan is trying to break.",
                                          "Bae-Luxe e Roxy, melhores amigas que viraram dupla de rap, a aposta que o Dre'Quan quer estourar.") },
      { i: "RB", img: IMG.raul, name: "Raul Bautista", d: T("A seasoned bank robber who treats every job like a calculated risk and keeps recruiting new talent.",
                                             "Assaltante de banco experiente que trata cada trabalho como risco calculado e vive recrutando gente nova.") },
      { i: "BH", img: IMG.brian, name: "Brian Heder", d: T("An old-school drug runner in the Leonida Keys. Jason works for him in exchange for a place to live.",
                                           "Traficante das antigas nas Leonida Keys. O Jason trabalha pra ele em troca de um lugar pra morar.") },
    ] },
  ] },

  { id: "lucia", title: T("Lucia Caminos", "Lucia Caminos"), tabs: CHAR_TABS, note: true,
    info: { i: "LC", img: IMG.lucia, rows: [
      [L_ROLE, T("Protagonist", "Protagonista")],
      [T("Origin", "Origem"), "Liberty City"],
      [T("Lives in", "Mora em"), "[[leonida|Leonida]]"],
      [L_PARTNER, "[[jason|Jason Duval]]"],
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
      { p: T("Rockstar revealed six regions before launch. Each one has its own page, and all of them are on the [[map|interactive map]].",
             "A Rockstar revelou seis regiões antes do lançamento. Cada uma tem página própria, e todas estão no [[map|mapa interativo]].") },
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
      { stub: [STUB, T("You can help by mapping trails, hunting grounds and campsites.", "Você pode ajudar mapeando trilhas, áreas de caça e acampamentos.")] },
    ] },

  { id: "gameplay", title: T("Gameplay", "Jogabilidade"), body: [
    { p: T("Grand Theft Auto VI is an open-world action game played in third person. This page lists the systems confirmed before and at launch.",
           "Grand Theft Auto VI é um jogo de ação em mundo aberto, em terceira pessoa. Esta página lista os sistemas confirmados antes e no lançamento.") },
    { h: T("Two protagonists", "Dois protagonistas") },
    { p: T("The story is told through [[lucia|Lucia]] and [[jason|Jason]]. As in GTA V, the player can follow either character, and many jobs are planned and pulled off as a pair.",
           "A história é contada por [[lucia|Lucia]] e [[jason|Jason]]. Como no GTA V, dá pra acompanhar qualquer um dos dois, e muitos trabalhos são planejados e executados em dupla.") },
    { h: T("Open world", "Mundo aberto") },
    { p: T("The whole state of [[leonida|Leonida]] can be explored by car, motorbike, boat, airboat and aircraft. Crowds are dense, and the in-game social media feeds react to what happens in the world.",
           "Todo o estado de [[leonida|Leonida]] pode ser explorado de carro, moto, barco, aerobarco e avião. As multidões são densas, e as redes sociais dentro do jogo reagem ao que acontece no mundo.") },
    { h: T("Platforms", "Plataformas") },
    { table: { head: [T("Platform", "Plataforma"), T("Status", "Situação")], rows: [
      ["PlayStation 5", T("Available since 19/11/2026, 30 fps", "Disponível desde 19/11/2026, 30 fps")],
      ["Xbox Series X|S", T("Available since 19/11/2026, 30 fps", "Disponível desde 19/11/2026, 30 fps")],
      ["PC", T("Not announced", "Não anunciado")],
    ] } },
    { stub: [EXPAND, T("Wanted levels, heists, properties and the online mode will get their own pages.", "Nível de procurado, assaltos, propriedades e o modo online vão ganhar páginas próprias.")] },
  ] },

  { id: "editions", title: T("Editions and price", "Edições e preço"), body: [
    { p: T("Grand Theft Auto VI launched in two editions. Prices below are the U.S. launch prices.",
           "Grand Theft Auto VI saiu em duas edições. Os preços abaixo são os de lançamento nos EUA.") },
    { table: { head: [T("Edition", "Edição"), T("Price", "Preço"), T("Notes", "Observações")], rows: [
      [T("Standard", "Padrão"), "US$ 80", T("Base game.", "Jogo base.")],
      ["Ultimate", "US$ 100", T("Base game plus bonus content.", "Jogo base com conteúdo bônus.")],
    ] } },
    { h: T("Physical copies", "Cópia física") },
    { p: T("Retail boxes contain a download code instead of a disc, a choice that drew complaints from collectors at launch.",
           "As caixas vendidas em loja trazem um código de download no lugar do disco, escolha que gerou reclamação de colecionadores no lançamento.") },
    { stub: [HELP, T("Add Brazilian prices on PlayStation Store and Microsoft Store.", "Adicione os preços brasileiros na PlayStation Store e na Microsoft Store.")] },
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
      { d: "18/11/2026", t: T("Reviews go live with a Metascore of 99, tying the site's all-time record.", "Saem as análises, com nota 99 no Metacritic, empate com o recorde histórico do site.") },
      { d: "19/11/2026", big: true, t: T("Worldwide launch on PlayStation 5 and Xbox Series X|S.", "Lançamento mundial no PlayStation 5 e Xbox Series X|S.") },
    ] },
    { h: T("References", "Referências") },
    { refs: [
      ["Al Jazeera, 19/11/2026", "https://www.aljazeera.com/news/2026/11/19/grand-theft-auto-vi-launches-to-rave-reviews-after-13-year-wait"],
      ["CBS News", "https://www.cbsnews.com/news/grand-theft-auto-6-release-date-price-what-to-know/"],
      ["OpenCritic", "https://opencritic.com/news/33549/gta-6-officially-costs-80"],
      ["The Next Web", "https://thenextweb.com/news/gta-vi-metacritic-99-reviews-30fps-launch"],
    ] },
  ] },
];

export const NAV: { h: Txt; ids: string[] }[] = [
  { h: T("Navigation", "Navegação"), ids: ["main", "map", "history", "gameplay", "editions"] },
  { h: T("People", "Pessoas"), ids: ["characters", "lucia", "jason"] },
  { h: T("Places", "Lugares"), ids: ["leonida", "vice-city", "leonida-keys", "grassrivers", "port-gellhorn", "ambrosia", "mount-kalaga"] },
];

