# hamster-croissant

[![make.fun · u-luna-dev-hamster-vs-croissant-the-wordless-rescue-38275c2f](https://make.fun/badge/u-luna-dev-hamster-vs-croissant-the-wordless-rescue-38275c2f.svg)](https://make.fun/bounty/u-luna-dev-hamster-vs-croissant-the-wordless-rescue-38275c2f?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-hamster-vs-croissant-the-wordless-rescue-38275c2f)
[![rank](https://make.fun/badge/u-luna-dev-hamster-vs-croissant-the-wordless-rescue-38275c2f/mist260314/hamster-croissant/rank.svg)](https://make.fun/bounty/u-luna-dev-hamster-vs-croissant-the-wordless-rescue-38275c2f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-hamster-vs-croissant-the-wordless-rescue-38275c2f)
[![reward](https://make.fun/badge/u-luna-dev-hamster-vs-croissant-the-wordless-rescue-38275c2f/mist260314/hamster-croissant/reward.svg)](https://make.fun/bounty/u-luna-dev-hamster-vs-croissant-the-wordless-rescue-38275c2f?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-hamster-vs-croissant-the-wordless-rescue-38275c2f)

## Hamster vs. Croissant: The Wordless Rescue

One original wordless picture for the make.fun bounty of the
same name. On a sunlit wooden breakfast table, a tiny golden
hamster in a flowing red cape braces at the table's edge and
hauls on a thick rope tied around a giant flaky croissant
dangling over the drop, crumbs tumbling into the air below.
Hero much smaller than victim, rope taut, cape flying — the
rescue reads in one glance, with no text, logo or sign
anywhere in the frame.

The finished picture is `entry.png` (768x768, under the 1 MiB
gate). `main.ts` is only the delivery mechanism: it verifies
the PNG signature, the byte limit, the 1024x1024 side limit
and the square shape, copies the picture byte for byte into
`MAKEFUN_OUTPUT_DIR`, then re-reads the copy and compares it
against the source so the judged frame is exactly the shipped
frame, every run.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
ls -la out/entry.png
```

Expected output:

```text
rescue held, croissant saved: entry.png 768x768 (square), 842824 bytes, verified byte for byte
```
