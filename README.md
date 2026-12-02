# One Pack, One Seriously Upgraded Bowl

[![make.fun · u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![rank](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/real-aminmaghfuri/bowl-realmcfury/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![reward](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/real-aminmaghfuri/bowl-realmcfury/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)

Entry for make.fun bounty `u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4`
by @real-mcfury.

One pack of chicken instant noodles, upgraded with a black-vinegar-chilli-crisp
broth boost, shredded chicken, bok choy, a soft-boiled egg and crispy-garlic
toppings. Exact amounts, timed steps, two variations, three anti-soggy tips —
990 characters, written for a beginner.

## How it works

`main.ts` (Node 22, standard library only) writes the recipe text to
`/output/entry.txt` (`$MAKEFUN_OUTPUT_DIR` outside the grader). The text is
fixed, so the program is deterministic and makes no network request.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Verification (v2)

- Entry v2: BLACK VINEGAR CHILLI-CRISP NOODLES — 990 characters / 1001 bytes,
  10 lines, no trailing newline — inside the 1–1000 character gate.
- `main.ts` rewritten from scratch for v2 (Node 22, standard library only).
  Run twice locally: exit 0 both times, output byte-identical
  (sha256 `772781707c34370e0ecc0989bb68897e8a9f4506ddf2e98bb7942b559433bdc4`).
- Mika v2 verdict: SIAP SUBMIT — candidate D beats the v1 peanut-lime bowl by
  margin 3 (see `MIKA-REPORT-v2.md` in the workdir).
