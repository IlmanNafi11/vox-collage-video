# Worked example script: Kenapa kopi makin mahal?

Topic: why coffee keeps getting more expensive. Language: Indonesian.
Aspect 9:16, 6 beats x 5s = 30s, arc `hook_payoff`, theme `newsprint-editorial`.
Captions carry the story muted; narration lines below drop in per beat.

| Beat | Headline | Narration | BG | Camera | Elements |
|---|---|---|---|---|---|
| 1 | KOPI MAKIN MAHAL | Kopi pagi kamu makin mahal. Ini sebabnya. | cream `#e8dcc3` | push_in | cup fly-in, coin drop, tape |
| 2 | DULU BARANG MEWAH | Dulu kopi barang mewah, diangkut kapal berbulan-bulan. | blue `#2e4a8f` | pan | ship fly-in, sack drop |
| 3 | PETANI DI UJUNG | Sekarang pun, petani hanya menerima sebagian kecil harganya. | teal `#1d6f6a` | tilt | farmer fly-in, tape |
| 4 | PANEN MENYUSUT | Cuaca ekstrem di negara produsen memangkas panen dunia. | slate `#3a3f4a` | push_in | farmer slide, sack drop |
| 5 | HARGA MELAMBUNG | Pasokan turun, permintaan naik. Harga pun melambung. | red `#a0281e` | pull_out | starburst, cup pop, coins drop |
| 6 | SETIAP CANGKIR, CERITA | Setiap cangkir menyimpan perjalanan yang panjang. | cream `#e8dcc3` | static | confetti, sack slide, cup fly-in |

Element pool (`public/elements/`): `cup.png`, `farmer.png`, `ship.png`,
`sack.png` generated with the identical style block from
`references/look-and-prompts.md` (newsprint-editorial picks) on flat cream,
cut out with `scripts/cutout.py`; `coin.svg` drawn in code. Raw generations
kept in `public/elements/raw/`.

Claims are qualitative and mechanism-level (long supply chain, weather-driven
harvest cuts, supply and demand); no specific price figure is asserted. A
production version carrying a number must verify it first and qualify it on
screen.
