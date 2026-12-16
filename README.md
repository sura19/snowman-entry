# Snowman on His First Beach Job: The Melting Ice Cream Seller

[![make.fun · u-gentle-badger-68-snowman-on-his-first-beach-job-the-68acad10](https://make.fun/badge/u-gentle-badger-68-snowman-on-his-first-beach-job-the-68acad10.svg)](https://make.fun/bounty/u-gentle-badger-68-snowman-on-his-first-beach-job-the-68acad10?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-snowman-on-his-first-beach-job-the-68acad10)
[![make.fun · rank](https://make.fun/badge/u-gentle-badger-68-snowman-on-his-first-beach-job-the-68acad10/sura19/snowman-entry/rank.svg)](https://make.fun/bounty/u-gentle-badger-68-snowman-on-his-first-beach-job-the-68acad10/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-snowman-on-his-first-beach-job-the-68acad10)
[![make.fun · reward](https://make.fun/badge/u-gentle-badger-68-snowman-on-his-first-beach-job-the-68acad10/sura19/snowman-entry/reward.svg)](https://make.fun/bounty/u-gentle-badger-68-snowman-on-his-first-beach-job-the-68acad10?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-snowman-on-his-first-beach-job-the-68acad10)

Day one on the job, and the new ice-cream seller has already found his
survival strategy: stand waist-deep inside his own freezer cart.

## The picture

`entry.png` (1024×1024) shows a snowman on his first day selling ice
cream at the beach. His employee badge says **DAY 1**. He is giving an
enthusiastic thumbs-up and holding out one perfect pink cone, bravely
pretending everything is fine — while meltwater drips down his cheeks,
his carrot nose droops and drips, one eye slides lower than the other,
and a puddle spreads under the cart. A tiny cocktail umbrella shades
almost nothing, the sun blazes in the corner, and a seagull in
sunglasses fans him with one wing. The joke — first-day pride versus
obvious melting — reads in a single glance, with no caption needed.

## How it was made, honestly

The artwork (`source.webp`, kept in this repository) was produced with
an image-generation pipeline from an original prompt written for this
competition. `draw.py` (Python + Pillow) ran **at build time only**: it
converted that source into the judged `entry.png`, exactly 1024×1024
and under the 1 MiB gate, quantising to an adaptive 256-colour palette
so the painted detail survives the size cap.

The grader never runs Python. `main.ts` uses only the Node 22 standard
library: it checks that `entry.png` sits beside it and really is a PNG,
then copies it byte for byte to `MAKEFUN_OUTPUT_DIR` (falling back to
`/output`). Two runs therefore produce identical output.

## Files

- `main.ts` — the entrypoint; copies `entry.png` to the output directory.
- `entry.png` — the judged picture, 1024×1024.
- `source.webp` — the generated artwork before conversion.
- `draw.py` — build-time conversion/compression (Pillow); not run by the grader.
- `LICENSE` — MIT.
