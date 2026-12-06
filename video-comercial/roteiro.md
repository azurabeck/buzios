# Comercial Búzios

Formato: 16:9, 1920×1080, 30 fps. Português e inglês: 48 s. Espanhol: 52 s.
O site toca sem som, então as frases na tela contam a história.

## Cenas (versões em português e inglês)

| Tempo | Frase | Imagem | Clipe |
|---|---|---|---|
| 0–4 s | Búzios · O Rio é muito mais | Aéreo da praia | [29809304](https://www.pexels.com/pt-br/video/29809304/) (já baixado; confirmar se é a Azeda) |
| 4–7 s | As praias mais amadas pelos cariocas | Barcos na baía | [29809301](https://www.pexels.com/pt-br/video/29809301/) (confirmar o lugar) |
| 7–9,5 s | Azeda | Outro trecho do aéreo | 29809304 |
| 9,5–12 s | João Fernandes | Praia vista de cima | **Gravar** |
| 12–14,5 s | Geribá | Surf, faixa de areia | **Gravar** |
| 14,5–17 s | Ferradura | Enseada, mar calmo | **Gravar** |
| 17–21 s | Pôr do sol no Porto da Barra | Píer de Manguinhos | [34375695](https://www.pexels.com/pt-br/video/por-do-sol-em-manguinhos-34375695/) (marcado em Búzios) |
| 21–25 s | A alta gastronomia de Búzios | Prato, mesa com vista, brinde | **Gravar** no Porto da Barra, com autorização do restaurante |
| 25–29 s | Rua das Pedras, o coração de Búzios | Caminhando, início da noite | **Gravar** |
| 29–33 s | Noites boêmias e agitadas | Luzes, música, mesas cheias | **Gravar** |
| 33–36 s | Vai ficar na cidade? Tem mais por perto | Estrada ou saída de Búzios | **Gravar** (passageiro ou suporte fixo, nunca quem dirige) |
| 36–39 s | Cabo Frio, 40 a 50 min | Praia do Forte | [34607129](https://www.pexels.com/pt-br/video/34607129/) (marcado em Cabo Frio) |
| 39–44 s | Arraial do Cabo, cerca de 1 hora | Pontal do Atalaia | [34834932](https://www.pexels.com/pt-br/video/34834932/) (título diz Pontal do Atalaia) |
| 44–48 s | Seu transfer para Búzios. Agende agora | Volta ao aéreo da praia | 29809304 |

**Versão em espanhol:** depois da noite (33 s), entram 4 s de "Un destino excelente para hispanohablantes", com mais um trecho da Rua das Pedras. O resto anda 4 s.

## O que gravar
Celular na horizontal, 4K ou 1080p a 30 fps, 8 a 10 s por plano, movimento lento.

- João Fernandes, Geribá e Ferradura: 2 planos cada, entre 9h e 11h
- Porto da Barra: prato chegando, brinde, mesa com vista
- Rua das Pedras: caminhada entre 18h e 19h, com o céu ainda azul
- Noite: fachadas iluminadas, música ao vivo, mesas cheias ao fundo
- Estrada chegando a Búzios

Evite rostos em primeiro plano sem autorização.

## Montagem no CapCut
1. Novo projeto, 16:9, 30 fps. Importe os clipes.
2. Coloque os clipes na ordem da tabela e corte nos tempos indicados.
3. Importe `legendas-pt.srt` como arquivo de legenda. O menu muda conforme a versão; procure em Legendas.
4. Estilo: fonte sem serifa em negrito, branca, sombra leve, embaixo à esquerda. Na abertura e no final, centralizada.
5. Cor: um único ajuste em todos os clipes, um pouco mais quente. Transições: corte seco; dissolução só na abertura e no final.
6. Música: instrumental, crescendo na noite. Use uma faixa liberada para uso comercial.
7. Exporte em 1080p e taxa baixa, até uns 30 MB. Para o celular, exporte também em 540p ou 720p.
8. Duplique o projeto e troque a legenda para inglês e espanhol. No espanhol, inclua a cena extra.

Salve em `buzios/video/` com estes nomes:

| Idioma | Tablet | Celular |
|---|---|---|
| Português | `buzios.mp4` | `buzios-celular.mp4` |
| Inglês | `buzios-en.mp4` | `buzios-en-celular.mp4` |
| Espanhol | `buzios-es.mp4` | `buzios-es-celular.mp4` |

Os nomes em português são os do vídeo provisório: substitua. Para inglês e espanhol, tire as barras `//` das linhas em `config.js`.

## Fontes
- Tempos: guias citam 40 a 50 min até Cabo Frio e cerca de 1 h até Arraial (a Uber registra média de 71 min). Trânsito e feriado aumentam.
- Pontal do Atalaia no ranking The World's 50 Best Beaches 2026: [CNN Brasil](https://www.cnnbrasil.com.br/viagemegastronomia/viagem/brasil-tem-duas-praias-entre-as-50-melhores-do-mundo-em-2026/)

## Clipes já baixados (pasta `clipes`)
| Arquivo | Duração | Trecho a usar | Cena |
|---|---|---|---|
| `01-barcos-na-baia.mp4` | 12,6 s | 8 a 11 s | 4–7 s |
| `02-pier-manguinhos.mp4` | 21,6 s | 10 a 14 s | 17–21 s |
| `03-cabo-frio.mp4` (4:3) | 6,7 s | 3,5 a 6,5 s, quando aparece a praia | 36–39 s |
| `04-pontal-do-atalaia.mp4` (4:3) | 12,7 s | 7,5 a 12,5 s, quando a areia aparece inteira | 39–44 s |

Nos dois 4:3, amplie até preencher a tela 16:9 (corta um pouco em cima e embaixo).
O aéreo da praia está em `../video/buzios.mp4` (1280×720, 43 s).

## Corte inicial (25,5 s, só com os clipes já baixados)
Legenda: `legendas-corte-inicial-pt.srt`. Projeto 16:9, 30 fps.

| Na linha do tempo | Arquivo | Trecho do clipe |
|---|---|---|
| 0–4 s | `../video/buzios.mp4` | 0 a 4 s |
| 4–7 s | `01-barcos-na-baia.mp4` | 8 a 11 s |
| 7–9,5 s | `../video/buzios.mp4` | 20 a 22,5 s (escolher outro se parecer repetido) |
| 9,5–13,5 s | `02-pier-manguinhos.mp4` | 10 a 14 s |
| 13,5–16,5 s | `03-cabo-frio.mp4` | 3,5 a 6,5 s (preencher a tela) |
| 16,5–21,5 s | `04-pontal-do-atalaia.mp4` | 7,5 a 12,5 s (preencher a tela) |
| 21,5–25,5 s | `../video/buzios.mp4` | 38 a 42 s |

Sem o nome "Azeda" até o lugar ser confirmado. Se não houver passeio a Cabo Frio e Arraial, acrescentar "passeio não incluso".

## Nova versão (30/11/2026): substitui o corte inicial acima
Só praias da região, aéreas, mar azul, 2 s cada, com o nome na tela. Clipes antigos reprovados (escuros).

| Tempo | Nome na tela | Candidato (Adobe Stock, pago; visto só na miniatura) |
|---|---|---|
| 0–3 s | Búzios · O Rio é muito mais | 2250609283 (João Fernandes B) |
| 3–5 s | João Fernandes | 2260210564 |
| 5–7 s | Tartaruga | 248813695 |
| 7–9 s | Ferradura | 2089850154 |
| 9–11 s | Geribá | 1943975845 |
| 11–13 s | Praia do Forno | 971121479 |
| 13–15 s | Ilha do Japonês · Cabo Frio · 40 a 50 min | 242841092 |
| 15–17 s | Pontal do Atalaia · Arraial do Cabo · cerca de 1 h | 996286486 |
| 17–20 s | Seu transfer para Búzios · Agende agora | a definir |

Rua das Pedras, noite e gastronomia entram com 2 s cada quando houver imagem (total 26 s).

## Filme com fotos (30/11/2026): substitui os candidatos pagos
Fotos livres, mesma ordem e tempos (20 s); movimento lento de zoom em cada foto. Nada baixado ainda.

| Cena | Foto | Autor e licença |
|---|---|---|
| Abertura | https://unsplash.com/photos/FjYtaZrpBNY (lugar: Búzios) | Ronaldo Gouvêa, Unsplash |
| João Fernandes | https://commons.wikimedia.org/wiki/File:Praia_de_João_Fernandes.jpg | Lorraineoli, CC BY-SA 4.0 |
| Tartaruga | https://commons.wikimedia.org/wiki/File:Praia_da_Tartaruga_-_Búzios_-_RJ_Imagem_Aérea.jpg | Gledson Agra de Carvalho, CC BY-SA 4.0 |
| Ferradura | https://commons.wikimedia.org/wiki/File:Praia_da_Ferradura_com_botes_de_pesca.jpg | Alberto1939, CC BY-SA 4.0 |
| Ferradurinha (extra) | https://www.pexels.com/photo/18988842/ | Zeca Souza (a confirmar), Pexels |
| Geribá (fraca) | https://commons.wikimedia.org/wiki/File:Parque_Estadual_da_Costa_do_Sol_-_Anna_Cláudia_Gouveia_Salomon_(33).jpg | AnnaClGS, CC BY-SA 4.0 |
| Forno (Búzios) | https://commons.wikimedia.org/wiki/File:Buzios-Forno1.jpg | Fulviusbsas, CC BY-SA 3.0 |
| Ilha do Japonês (confirmar; a página só diz Cabo Frio) | https://www.pexels.com/photo/19342468/ | Pexels |
| Pontal do Atalaia | https://commons.wikimedia.org/wiki/File:Costa_do_Sol_Pontal.jpg | Antônio André Lopes de Oliveira, CC BY-SA 4.0 |

CC BY-SA: dar crédito (autor, licença, link) e, se a foto virar parte de obra adaptada, distribuir o filme sob a mesma licença.

## Filme pronto (26,2 s, sem som)
Arquivos: `video/filme-{pt,en,es}-{tablet,celular}.mp4` (usados no site) e `video-comercial/filme-{pt,en,es}-largo.mp4` (16:9, para CapCut e redes).
Para mudar frases, tempos ou fotos: `filme.js`; abrir `filme.html` no servidor local e chamar `gerar('pt','tablet')`.
