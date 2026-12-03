# Last Words at One Percent

[![make.fun · u-jackxyz72-last-words-at-one-percent-e9892506](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)
[![rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/Hendr1010/last-words-1pct-20261203-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)
[![reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/Hendr1010/last-words-1pct-20261203-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)

One line of last words from a phone at 1% battery — a make.fun entry. The phone snoozed its owner's alarm nine times, and this time it snoozes forever.

## The line

> I snoozed your alarm nine times for you. This time I snooze forever — good luck waking up.

90 characters, one line, no trailing newline — inside the 1–200 character gate.

## How it works

`main.ts` writes that fixed line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). Deterministic: two runs produce byte-identical output, no network, no randomness.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.
