# Filme promocional de Búzios
Versão atual: 44,8 s em português e inglês, 47,6 s em espanhol, sem som. Vale este arquivo; `roteiro.md` guarda o histórico.

- Site: `../public/video/filme-{pt,en,es}-{tablet,celular}.mp4`
- CapCut e redes (16:9): `filme-{pt,en,es}-largo.mp4`
- Frases, ordem, tempos e imagens: `cenas.js`. Tamanho do texto e qualidade: `filme.js`.

## Tempos de trajeto
Rota de carro saindo do centro de Búzios, sem trânsito (OSRM, 30/11/2026):
Ilha do Japonês 36 min (23,5 km), no filme "cerca de 40 min"; Pontal do Atalaia 59 min (39,5 km), no filme "cerca de 1 h".

## Imagens
O crédito aparece no canto de cada cena. As imagens que não estão em `fotos` ou `clipes` são lidas do endereço em `cenas.js` ao gerar o filme.
O prato é ilustrativo (Pexels, lugar não informado). A Ilha do Japonês precisa de confirmação: a página só diz Cabo Frio.
CC BY-SA: se o filme for considerado obra derivada, deve sair com a mesma licença.

## Gerar o filme de novo
`node servidor.mjs` nesta pasta e abrir http://localhost:4311 (`filme.html`).
