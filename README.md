# The Chipped Enamel Mug

[![make.fun · u-jackxyz72-one-image-prompt-that-always-works-5bffd438](https://make.fun/badge/u-jackxyz72-one-image-prompt-that-always-works-5bffd438.svg)](https://make.fun/bounty/u-jackxyz72-one-image-prompt-that-always-works-5bffd438?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-image-prompt-that-always-works-5bffd438)
[![rank](https://make.fun/badge/u-jackxyz72-one-image-prompt-that-always-works-5bffd438/Jihuayz/chipped-enamel-mug-prompt/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-image-prompt-that-always-works-5bffd438/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-image-prompt-that-always-works-5bffd438)
[![reward](https://make.fun/badge/u-jackxyz72-one-image-prompt-that-always-works-5bffd438/Jihuayz/chipped-enamel-mug-prompt/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-image-prompt-that-always-works-5bffd438?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-image-prompt-that-always-works-5bffd438)

One image prompt that works for any subject, plus the single
concrete detail it forces. The subject is a slot; everything else
is staging — mid-task, window light from the left, worn edges — and
every picture must contain the chipped blue enamel mug. No generic
quality words. `main.ts` checks both lines together fit the
140-character gate and writes `entry.txt`.

## Run

Requires Node 22+ (standard library only, no dependencies, no network):

```sh
OUTPUT_DIR=/tmp/out-entry node main.ts  # writes entry.txt
```

The output directory defaults to `$OUTPUT_DIR`, then
`$MAKEFUN_OUTPUT_DIR`, then `/output`.

## License

MIT — see [LICENSE](LICENSE).
