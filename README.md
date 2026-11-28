# Leonida Wiki

Wiki de fã de **Grand Theft Auto VI**, em português e inglês, com um mapa interativo de Leonida.

Fan-made **Grand Theft Auto VI** wiki in Portuguese and English, with an interactive map of Leonida.

## O que tem

- Páginas de personagens (Lucia, Jason e elenco de apoio), das 6 regiões de Leonida, jogabilidade, edições e histórico de lançamento
- Página de mapa com duas abas: o mapa do wiki (MapLibre), com mais de 5.800 pontos em 136 categorias, organizadas em Locais, Coleções e Atividades (cartas por coleção, scans do WAiNK por tipo, lojas por tipo, operações por gangue), link pra compartilhar cada ponto, foto e descrição dos pontos, busca, progresso de "encontrados" salvo no navegador, marcadores próprios e modo noite; e o mapa do Map Genie, pela incorporação oficial que eles oferecem (iframe)
- Troca de idioma EN/PT, busca no wiki, tema claro e escuro

## Rodar

```bash
npm install
npm run dev
```

`npm run build` gera a versão de produção em `dist/`.

## Estrutura

| Arquivo | Papel |
|---|---|
| `src/content.ts` | Textos do wiki (EN + PT) e endereços das imagens |
| `src/App.tsx` | Páginas do wiki e rotas por `#hash` |
| `src/map/OpenMap.tsx` | Mapa interativo |
| `public/openmap/` | Pontos, categorias e regiões do mapa (dados do Open GTA 6 Map) |
| `scripts/sync-openmap.py` | Atualiza os dados do mapa a partir da fonte |
| `src/map/data.ts` | Lugares citados nas páginas das regiões |

## Contribua

O projeto é open source e toda ajuda é bem-vinda: corrigir um texto, traduzir, criar uma página ou adicionar um lugar no mapa.

1. Faça um fork e crie uma branch
2. Rode `npm install` e `npm run dev`
3. Textos do wiki ficam em `src/content.ts`. Os pontos do mapa vêm do [Open GTA 6 Map](https://github.com/fbritoferreira/gta6): ponto novo ou correção de posição vai pra lá, e `python3 scripts/sync-openmap.py` traz a atualização
4. Rode `npm run build` e abra um pull request

## Créditos e direitos

- Projeto de fã, não oficial. Sem ligação nem aval da Rockstar Games ou da Take-Two Interactive.
- Grand Theft Auto, Leonida e todas as artes, retratos e o mapa oficial pertencem à **Rockstar Games**. Nenhuma imagem da Rockstar está neste repositório: o app carrega as imagens do [gta.wiki](https://gta.wiki), que permite esse uso.
- A aba "Map Genie" mostra o site [mapgenie.io](https://mapgenie.io/grand-theft-auto-6/maps/leonida) dentro de um iframe, pelo código de incorporação que eles publicam. O mapa, os ícones e os pontos de lá são do Map Genie e não estão neste repositório.
- O mapa do wiki usa os dados do [Open GTA 6 Map](https://github.com/fbritoferreira/gta6) (fbritoferreira), sob a licença [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): mapa de fundo, ícones e fotos são carregados do site deles, e os pontos estão em `public/openmap/`, com campos sem uso removidos, coordenadas arredondadas e cada ponto arquivado numa categoria própria do wiki. Map data from Open GTA 6 Map (fbritoferreira), CC BY 4.0. A licença MIT deste repositório vale só pro código.
- Nomes de lugares tirados do mapa oficial de Leonida e das categorias do [gta.wiki](https://gta.wiki) (CC BY-NC-SA 3.0).

## Licença

O **código** está sob a licença MIT (veja `LICENSE`). A licença não cobre marcas, artes nem textos de terceiros citados acima.
