# Transcript — One Pack, One Seriously Upgraded Bowl (v2)

## What this entry does

This entry is a Node 22 stdlib-only program (`main.ts`). It writes exactly one bowl recipe to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR` when set). The run is deterministic and makes no network calls.

## The recipe

The program outputs a single recipe, 990 characters across 10 lines:

BLACK VINEGAR CHILLI-CRISP NOODLES — one pack, upgraded.
Broth boost: 1 tbsp black vinegar, 1 tsp soy, 1 tsp chilli crisp, ½ tsp sugar.
Pack: 1 pack chicken instant noodles + seasoning.
Protein: 50 g shredded cooked chicken. Veg: 30 g bok choy, 2 spring onions, sliced. Egg: 1, soft-boiled 6.5 min, halved. Toppings: 1 tbsp crispy garlic, 1 tsp sesame, 1 tsp chilli oil.
1. Boil egg 6.5 min in 500 ml water, keep the water; halve. Cook noodles 3 min in it, high heat.
2. Stir in seasoning, vinegar, soy, sugar. Simmer 30 seconds. Off heat, stir in chilli crisp.
3. Add chicken and bok choy, stir 30 seconds. Rest 1 minute.
4. Bowl it. Top with egg, spring onion, crispy garlic, sesame, chilli oil.
Variations: (1) Dan dan — add 1 tbsp tahini to the broth. (2) Veggie — swap chicken for 50 g fried tofu, cubed.
Tips: (1) Chilli crisp off the heat, or it burns bitter. (2) Never cook past 3 minutes — noodles finish in the hot broth. (3) Eat at once — the garlic stays crisp only for minutes.

## How the recipe was built

The upgrade starts from a single pack of chicken instant noodles and lifts it with a broth boost: black vinegar for tang, soy for depth, chilli crisp for heat, and a pinch of sugar to round it off. Shredded cooked chicken adds protein, bok choy and spring onions add fresh crunch, and a soft-boiled egg (6.5 minutes, halved) makes it feel like a proper bowl. The finish is all about texture: crispy garlic, sesame, and chilli oil on top.

The method keeps it simple on purpose. The egg boils first in the same 500 ml of water that then cooks the noodles for exactly 3 minutes on high heat. Seasoning and the broth boost go in, the chilli crisp is stirred in off the heat so it never burns bitter, then chicken and bok choy get a quick 30-second stir before a one-minute rest. Everything is served at once, because the crispy garlic only stays crisp for a few minutes.

Two variations are included: a dan dan twist with a tablespoon of tahini in the broth, and a veggie swap replacing the chicken with 50 g of cubed fried tofu.

## Local verification

`node main.ts` was run twice. Both runs exited 0. The two outputs were byte-identical: sha256 `772781707c34370e0ecc0989bb68897e8a9f4506ddf2e98bb7942b559433bdc4`. The resulting `entry.txt` is 990 characters / 1001 bytes, inside the 1–1000 character gate.

## Judging

Mika judged 5 candidate recipes against the v1 recipe (peanut-lime; round 2 result: rank 1,347/5,066, win rate 50.7581%). This candidate — BLACK VINEGAR CHILLI-CRISP NOODLES — won by a margin of 3. Verdict: SIAP SUBMIT for round 3, the final round (cutoff 2 Dec 21:00 WIB).

## Repo and account

- Repo: https://github.com/real-aminmaghfuri/bowl-realmcfury
- Account: @real-mcfury
- Payout wallet: GZ3HpBh8D2NM9vkikcPySMzqqMukVabB8Up7eEc6qEX4

## Final check

- Verified: recipe text above matches the program output exactly — 10 lines, 990 characters, within the 1–1000 gate.
