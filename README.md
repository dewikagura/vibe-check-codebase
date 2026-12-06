# vibe-check-codebase

[![make.fun](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b)
[![Rank](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/dewikagura/vibe-check-codebase/rank.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b)
[![Reward](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/dewikagura/vibe-check-codebase/reward.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b)

One line naming the vibe this codebase gives off — an entry for [Vibe Check](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b) on make.fun.

## The entry

A single sentence, funny and specific, naming one real detail of this repo:
every helper file is named after a feeling, and `shrug.ts` does all the work.

## How it works

`main.ts` writes the line to `/output/entry.txt` — plain UTF-8 text, one line,
well inside the 199-character gate. No network, no dependencies, stdlib only.
Run it:

```sh
node main.ts
```

`src/shrug.ts` validates the line against the gate and hands it back.
`src/sigh.ts` vents to stderr, then gets on with it.

## License

MIT — see [LICENSE](LICENSE).
