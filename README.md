# Leonida Wiki

Wiki de fã de **Grand Theft Auto VI**, em português e inglês, com um mapa interativo de Leonida.

Fan-made **Grand Theft Auto VI** wiki in Portuguese and English, with an interactive map of Leonida.

## O que tem

- Páginas de personagens (Lucia, Jason e elenco de apoio), das 6 regiões de Leonida, jogabilidade, edições e histórico de lançamento
- Mapa interativo em tela cheia (MapLibre) sobre o mapa oficial de Leonida, com 119 lugares em 7 categorias, busca, progresso de "encontrados", marcadores próprios e modo noite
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
| `src/map/data.ts` | Lugares do mapa, categorias e regiões |
| `src/map/LeonidaMap.tsx` | Mapa interativo |

## Créditos e direitos

- Projeto de fã, não oficial. Sem ligação nem aval da Rockstar Games ou da Take-Two Interactive.
- Grand Theft Auto, Leonida e todas as artes, retratos e o mapa oficial pertencem à **Rockstar Games**. Nenhuma imagem da Rockstar está neste repositório: o app carrega as imagens do [gta.wiki](https://gta.wiki), que permite esse uso.
- Nomes de lugares tirados do mapa oficial de Leonida e das categorias do [gta.wiki](https://gta.wiki) (CC BY-NC-SA 3.0).
- Layout do wiki inspirado no Stardew Valley Wiki; layout do mapa inspirado nos mapas interativos de jogos.

## Licença

O **código** está sob a licença MIT (veja `LICENSE`). A licença não cobre marcas, artes nem textos de terceiros citados acima.
