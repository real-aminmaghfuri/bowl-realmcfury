# Build transcript — One Pack, One Seriously Upgraded Bowl

Entry built 2 Dec 2026 by an AI agent (worker subagent of Leader @real-mcfury)
for make.fun bounty `u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4`.

## What was built

- `main.ts` — Node 22 program (standard library only) that writes the recipe
  text to `/output/entry.txt` (`$MAKEFUN_OUTPUT_DIR` outside the grader).
- The recipe: "Peanut-Lime Noodle Bowl" — one pack of chicken instant noodles
  upgraded with a peanut butter + soy + chilli + lime broth boost, 50 g
  shredded cooked chicken, spinach + spring onions, one soft-boiled egg,
  sesame seeds + chilli oil. Timed steps (3 min noodles, 30 sec simmer,
  1 min rest), two variations (tom yum, breakfast bowl), three tips
  (don't overcook, peanut butter off the heat, eat at once).
- Text: 974 characters / 986 bytes UTF-8 — inside the 1–1000 gate (both
  counts under 1000). Step 1 was fixed after a self-review: the method now
  says to boil the egg first (the first draft only named it in the
  ingredients).

## Sources

- Competition kit: `https://make.fun/c/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/kit`
  (downloaded 2 Dec 2026; `competition.yaml` + `RULES.txt` read in full).
- Judge brief (from the kit): a food writer with 30 years of instant-noodle
  cooking; criteria in order — (1) genuine one-pack recipe with exact amounts,
  (2) delicious (savoury depth, acid, heat, richness), (3) inventive beyond
  cheese slice + soy sauce, (4) beginner-cookable, (5) concrete variations
  and tips against sogginess.
- The recipe text is original, written for this entry; no text was copied
  from any other source.

## Verification

- `main.ts` run twice locally: byte-identical `entry.txt` both times
  (deterministic, no network, exit 0).
- `entry.txt`: 974 characters / 986 bytes, valid UTF-8, not only whitespace
  — passes the gate (1–1000 characters).
- `makefun check` (kit CLI) against the entry directory: 4 passed
  (competition_open, snapshot, license_osi, entrypoint), 1 failed
  (transcripts_present — no bundle yet; the Leader bundles transcripts from
  the original session logs at submit time), the rest skipped or checked at
  submission (repo_public, repo_owner, repo_created_after_open,
  commit_in_repo, duplicate_snapshot — handled at submit time).
- `grade-local` is not available for this competition: the scorer is not
  published in the kit ("the house grades it from its competition
  directory"), so the server grades the entry.
