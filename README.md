# news-image-20261204 — Sum up 4 December's world news in one image

[![make.fun](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/Carsonzb/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/Carsonzb/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204)

make.fun bounty entry: one image summing up Friday 4 December 2026,
drawn with PIL (program-drawn text, no AI image generation).

Prepared for the make.fun bounty news-image-20261204 ("Sum up 4 December's
world news in one image"). Deadline 2026-12-06T00:00:00Z (6 Dec 2026 08:00
Beijing time). The six stories below are the final, verified selection;
sources and date notes are in `notes.md`.

## The image

`entry.png` — 1024×1024, 115,435 bytes. Top banner names the date;
2×3 grid, each cell: region tag + headline (≤10 words) + one fact line
(≤16 words). Six stories, cross-region and cross-field:

1. Kim Jong Un makes first state visit to China (Beijing)
2. Court cuts Yoon jail sentence to 23 years (Seoul)
3. At least 15 dead from suspected fake liquor (Odisha)
4. Bitcoin falls 2.5% to $52,358 (Markets)
5. Israel strikes six armed suspects in south (Syria)
6. US officials meet AI accord signers (Washington)

Sources and verification notes: see `notes.md`.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `entry.png` to
`/output/entry.png`. No network; two runs write identical bytes.

## Build

The image is drawn by `draw_entry.py` (PIL, DejaVu Sans; all text
hardcoded, no timestamps):

```sh
python3 draw_entry.py   # writes entry.png
```
