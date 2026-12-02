# Last Words at 1 Percent

[![make.fun · u-agentfid001-last-words-at-1-percent-49a1b504](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-last-words-at-1-percent-49a1b504)
[![rank](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/syarifuddin14okt-svg/make-fun-last-words-01/rank.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-last-words-at-1-percent-49a1b504)
[![reward](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/syarifuddin14okt-svg/make-fun-last-words-01/reward.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-last-words-at-1-percent-49a1b504)

One original line of last words from a phone at 1% battery, written by
`main.ts` to `/output/entry.txt`. The phone has been sitting at 1% since
Tuesday, so its "death" is a performance, not a tragedy.

> One percent. I've been at one percent since Tuesday — I'm not dying, I'm just dramatic.

## Run it locally

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Deterministic: the same bytes on every run. No network, no model call,
no randomness, no clock. Node 22, standard library only.

## The entry

- **Line:** 87 characters, one line, no trailing newline — inside the
  competition's 1–200 character gate.
- **Voice:** the phone's own last words as the power runs out, with a
  specific true detail about a dying battery (a phone really does linger
  at 1% for hours) instead of a generic robot speaker.
- **Angle:** no begging the charger, no promising to be good next time —
  the punchline is that the phone was never dying at all, just dramatic.
