// One Pack, One Seriously Upgraded Bowl — entry program (Node 22, standard
// library only). It writes the recipe text to /output/entry.txt. Outside the
// grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The text is fixed: the program is deterministic (same bytes every run) and
// makes no network request.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const text = `PEANUT-LIME NOODLE BOWL — one pack, upgraded.
Broth boost: 1 tbsp smooth peanut butter, 1 tsp soy sauce, ½ tsp chilli flakes, juice of ½ lime.
Pack: 1 pack chicken instant noodles + seasoning.
Protein: 50 g shredded cooked chicken. Veg: 30 g spinach, 2 spring onions, sliced. Egg: 1, soft-boiled 6.5 min, halved. Toppings: 1 tsp sesame seeds, 1 tsp chilli oil.
1. Boil egg 6.5 min in 500 ml water; lift out. Cook noodles 3 min, high heat.
2. Stir in seasoning, peanut butter, soy, chilli. Simmer 30 seconds, off the heat, stir in lime juice.
3. Add chicken and spinach. Stir 30 seconds until wilted. Rest 1 minute.
4. Pour into a bowl. Top with egg, spring onion, sesame, chilli oil.
Variations: (1) Tom yum — swap peanut butter for 1 tsp tom yum paste. (2) Breakfast bowl — fried egg + crispy garlic.
Tips: (1) Never cook past 3 minutes — noodles finish in the hot broth. (2) Peanut butter goes in off the heat, or it splits. (3) Eat at once — noodles drink the broth fast.`;

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), text, 'utf8');
