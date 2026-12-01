# Contributing to AlertForge

Thanks for your interest! AlertForge grows mostly by **adding techniques** — and
that's content, not code, so you don't need to be a developer to contribute.

## Add a technique (no coding needed)

1. Copy an existing file in `data/techniques/` (e.g. `kerberoasting.json`).
2. Rename it to `<slug>.json`, where `<slug>` matches the `slug` field inside
   (lowercase, hyphens, e.g. `as-rep-roasting.json`).
3. Fill in the six parts:
   - **attack** — what the adversary does, and a defanged/illustrative command
   - **artifact** — the exact log/event trace it leaves
   - **detection** — a real, attributed rule + line-by-line annotations
   - **attack.tacticId / id / attackUrl** — the MITRE ATT&CK mapping
   - **falsePositives** — benign activity that could trip the rule
   - **mitigation** — how the underlying weakness is fixed
4. Validate it:
   ```bash
   bun run validate:content
   ```
   This fails if anything breaks the schema, and regenerates `data/index.json`.
5. Preview it: `bun run dev`.

## Content rules

- Every technique **cites its ATT&CK ID** and links to attack.mitre.org.
- Detection rules are **real and attributed** (name the source + its licence).
- **No invented statistics or fake tools.**
- Commands are **illustrative / lab-only** — never operational weapons.

## Code changes

1. Branch: `feat/...`, `fix/...`, or `docs/...`.
2. Keep PRs small and focused.
3. Before opening a PR, make sure these pass:
   ```bash
   bun run validate:content
   bun run check
   bun run build
   bun run test:e2e
   ```
4. Use clear commit messages (e.g. `feat: add category filter`).

## The one hard rule

AlertForge **explains** attacks; it never **runs** them. Contributions that add
attack-execution, live exploits, or malware payloads will not be accepted.
