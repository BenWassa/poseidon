# Poseidon — current project status

Last reconciled: **2026-10-23**

This is the living programme-status companion to the durable product contracts. It records current implementation and remaining work; it does not replace `PRODUCT.md` or `docs/PRD.md`.

## 2026-10-23 operational closeout checkpoint

This checkpoint updates tracking and release triage only; it does **not** change asset verdicts, source bytes, runtime manifests, production deployments or field-test evidence. The catalog remains the machine authority.

- **Current integrated application:** the repo manifests remain at **0.2.1** on `main`. PR #79 merged the isolated portfolio demo build on 2026-10-02; the intended GitHub Pages demo path is `/poseidon/demo/` (live availability has not been independently verified here). The next named release is still pending: Release Please PR **#80** proposes **0.3.0**, is mergeable, and shows two failed workflow runs. Those runs contain zero jobs: GitHub does not start workflows for a pull request opened with the built-in `GITHUB_TOKEN` until someone approves them, and they expire as failures. Every earlier release pull request (for example #72) has the same two runs, and the full gate runs on `main` right after the merge. Do not claim 0.3.0 was released until its tag exists.
- **Art programme #60:** **56 total / 40 keep / 0 provisional / 16 remake**. Of the 35 original post-review remake targets, 19 approved replacements have been integrated. Pending: **five Lane A** sources, owner-approved later on 2026-10-23 and normalized to immutable 1024-pixel `candidate-v4.webp` files in PR #82, which still need catalog and runtime promotion; **three Lane C** approved replacement images with unrecoverable/corrupt published bytes (blue chromis, sharpnose puffer, balloonfish); **eight Lane D** images documented as approved but not present as retrievable source bytes on any branch. A search of every ref on 2026-12-31 found only the older v1/v2 sources, the rejected review files, and 31 to 34 byte corrupt blobs for Lane C.
- **Recovery first:** audit existing local, uploaded, GitHub and previous-source revisions for the exact accepted images before considering new generation. Do not substitute earlier rejected files or invent approval or hashes. Keep one file per species, immutable candidate revision, owner review gate, per-species commits and centralized catalog/runtime promotion per `docs/CREATURE_ART_PRODUCTION_WORKFLOW.md`.
- **Other gates:** #14 requires physical Pixel acceptance evidence; #34 transparent specimen derivation remains deferred until the image programme completes. Parent issues #1 and #5 should remain open until the appropriate closeout conditions are met.
- **Next sequence:** merge the Lane A sources (#82) and promote them; Lane C and D exact-image recovery/publication; cross-library approval and guarded promotion; `npm run gate`; Pixel field acceptance; issue/release closeout.

The detailed historical integration state and permanent product rules remain below.

## Current integrated baseline

The named product version is recorded in the workspace manifests and GitHub Releases; live deployment identity includes its exact Git revision. The application is a deployed React/Vite/TypeScript PWA with Firebase-backed approved-user persistence, local/offline shadow persistence, canonical marine content and a guarded creature-asset pipeline.

Production targets:

- GitHub Pages: `https://benwassa.github.io/poseidon/` (continuous deployment from main);
- Firebase Hosting: `https://poseidon-e1e34.web.app/` (separate release deployment).

The live build revision, deployment workflow and release tag are exact deployment authorities.

The full repository gate is:

```bash
npm run gate
```

It includes strict source-catalog validation as well as canonical content/assets, lint/format, typechecks, domain/application tests, production build, PWA precache-budget verification and automated field-readiness acceptance.

Latest integration state: PRs #69, #74 and #75 are merged. Repaired PR #73 is merged with six valid candidates; three corrupt unpublished replacements were excluded. Named release publication and Firebase Hosting deployment follow the repository release recipe; a source merge alone does not establish both deployment targets.

## Product baseline

Implemented product capability includes Home, four-step Log Dive, site/context reuse, dive metadata, visual and unlisted creature selection, highlights, Journal/Dive Detail edit/delete, the full curated Marine Collection guide with sighting-derived `Seen / Not yet seen` state and runtime progress, derived trips and milestones, sourced Creature Detail, Atlas/Places plus evidence-backed map coordinates, derived stats/discoveries, offline persistence and migrations, JSON export/validated restore, accessibility/mobile composition, GitHub Pages deployment and PWA install/update/offline behavior.

Core architecture remains:

- npm workspaces;
- `apps/web` — React 19 + Vite + TypeScript + Tailwind CSS v4;
- React Router and Lucide React;
- `packages/domain` — framework-independent `PoseidonStore`, persistence and selectors;
- Firebase Google sign-in plus Firestore `approvedUsers` allowlist;
- `FirestorePersistence` with `LocalStoragePersistence` offline/write-through shadow;
- Vite PWA/offline shell;
- Vitest + Testing Library + Playwright production acceptance.

Do not restart stack selection or recreate the former external prototype architecture.

## Content and artwork baseline

Technical runtime coverage is complete; current visual approval and display coverage are partial:

- Mexican-Caribbean content pack: **3 regions, 24 dive sites/areas, 56 creatures**;
- **56 mapped source-catalog entries**;
- current integrated editorial state: **40 keep / 0 provisional / 16 remake**;
- **56 canonical runtime manifests**, each with deterministic 192/512/1024 WebP variants;
- **0 current content species** without a runtime manifest;
- remake-flagged species render the shared fallback silhouette in the app rather than their manifest art — see #60 below;
- **26/26 former #33 vector/procedural coverage masters replaced under #55 with reviewed realistic raster revisions**.

Owner direction on 2026-09-16 is **realistic HD raster marine-life imagery only**: no new creature SVG/vector art and no acceptance of vector-looking artwork merely because its runtime output is WebP.

The historical human visual inventory is:

- **30 original HD-source programme assets** — canonical runtime variants exist; the owner review, including the 2026-09-24 squid reclassification, retained 21 as `keep` and flagged 9 as `remake`;
- **26 former #33 coverage assets** — realistic raster replacements were promoted under #55, then all 26 current entries were marked `remake` by the later cross-library review;
- legacy marine-life SVG tooling/fallbacks — deprecated and not part of the approved creature-art inventory.

Original source revisions remain immutable. #38 / PR #42 supplied and promoted four accepted v2 replacements (spotted eagle ray, spotted trunkfish, Atlantic blue tang and Spanish hogfish). #39 completed the final four immutable v2 replacements (Caribbean cushion sea star, porkfish, queen conch and Caribbean reef octopus). That original batch was historically **30/30 keep and live**; the 2026-09-18 owner review supersedes its editorial states above.

#33 added the 26 previously uncovered content creatures in isolated reviewed batches and closed technical coverage at 56/56. PR #43 locked species-specific generation/review diagnostics for all 26 targets and corrected `honeycomb-cowfish` to accepted **`Acanthostracion polygonium`**. #55 then reused those diagnostic references while replacing every former #33 vector/procedural master with realistic raster art.

Human art inventory and production order: `docs/CREATURE_ASSET_LIBRARY.md`.
Machine provenance authority: `assets/source/creatures/catalog.json`.
Biological QA authority: `docs/CREATURE_ART_QA_REFERENCES.md`.

## Completed enhancement streams

### #21 — Sunlit Reef brand-system migration — complete

Migrated live UI, PWA chrome and generated icon to the locked Sunlit Reef palette while preserving auth, persistence, domain behavior and navigation.

### #24 — seeded mock-data dev mode — complete

`npm run dev` supports deterministic `0 / 3 / 5 / 15 / 30` personal-history presets through the development badge while preserving a hard zero-Firebase boundary in mock mode.

### #30 — promote approved HD creature art — complete

PR #32 promoted the 18 already-mapped `keep` source candidates through the guarded pipeline.

### #31 — original source mapping and closeout — complete

PR #35 resolved every former `creatureId: null` candidate through explicit sourced content authority. PR #36 promoted the four newly mapped `keep` sources. #38 and #39 then supplied the eight required biological replacements, leaving the original batch historically resolved at **30 keep / 0 provisional / 0 remake**. The current catalog supersedes historical editorial counts.

### #38 — remake batch A — complete

PR #42 replaced and promoted spotted eagle ray, spotted trunkfish, Atlantic blue tang and Spanish hogfish. Source/runtime validation and the full repository gate were green.

### #39 / #31 — original HD creature batch — complete

The final Caribbean cushion sea star, porkfish, queen conch and Caribbean reef octopus remakes use reviewed immutable v2 sources, are `keep`, and are promoted through the guarded runtime pipeline.

### #33 — complete starter-library runtime coverage — complete

All 26 formerly uncovered Mexican-Caribbean content creatures received immutable 1024×1024 source candidates and canonical runtime variants. Completion is defined as **56 content IDs = 56 mapped source entries = 56 canonical runtime manifests**. Biological identity and full/card-scale QA were promotion requirements.

The later owner realism direction did not reopen #33's coverage result; it created the separate #55 visual replacement programme.

### #55 — realistic HD replacement programme — complete on PR #57

All 26 former #33 vector/procedural coverage masters now have reviewed realistic 1024×1024 raster replacement revisions. Each accepted source was preserved as a later immutable candidate, recorded with source/author/license provenance, and promoted one species at a time through strict source validation, guarded runtime promotion and canonical 192/512/1024 validation.

The current curated 56-creature visual baseline no longer depends on vector-derived masters. Legacy creature SVG/procedural tooling remains historical/deprecated only. #34 may derive transparent raster specimens from approved realistic opaque masters where useful.

### 2026-09-18 owner source-art review

The owner completed a fresh visual review of all 56 source candidates. The review baseline became **21 keep / 35 remake** on 2026-09-24. The 2026-09-24 Caribbean reef squid reclassification from `keep` to `remake` accounts for the change from 22/34 to 21/35. `remake` is a source-art production queue, not a destructive runtime rollback: canonical files remain available to the guarded pipeline, while application display deliberately downgrades remake records to the shared fallback until an immutable replacement has been reviewed and promoted.

### #11 — source-art system — complete

The original source ZIP was hash-verified and imported. Source byte/SHA metadata, explicit ingestion modes and strict source/runtime validation remain the promotion authority.

### #12 — creature-art curation — complete

Biological/style QA established the original keep/remake split and the rule that wrong or ambiguous art remains blocked rather than being promoted for coverage.

### #15 — personal-history refinement — complete

Derived trip grouping, restrained milestones and richer sourced Creature Detail are merged. Dive history remains canonical; redundant derived state is not persisted.

### #16 — Atlas geodata/map — complete

The first truthful map and sourced starter-region coordinates are merged. Coordinate precision is explicit and missing-coordinate sites remain valid.

### #51 — full curated Marine Collection guide — complete

Collection joins the full curated creature catalogue from `useCreatures()` with sighting-derived history from `useCollection()` instead of treating history as catalogue membership. All curated creatures are visible by default with full-brightness artwork regardless of seen state; `Seen` is derived only from logged sightings and shown as a small marine "seen" badge on the tile rather than a muted/dimmed treatment, so the mark is never mistaken for a Pokédex-style unlock; `All / Seen / Not yet seen` composes with search/category; unseen Creature Detail remains open and unmuted; progress uses the runtime curated denominator; user-created creatures appear only with actual history and never affect that denominator. No discovery/unlock state or schema change was added.

The #51 matrix covers zero-history guide rendering, repeated sightings, edit/delete reversion to unseen, search/category/status composition, user-created denominator rules, unseen-detail access and missing-art fallback.

### #58 — raster marine fallback silhouettes — complete on PR #59

Approved canonical HD raster art remains first priority. Genuine missing/failed curated art resolves to one of 13 committed broad-morphology WebP silhouettes; user-created creatures retain monograms.

The fallback family lives under `assets/fallbacks/marine-life/` with a hash manifest, is BASE_URL-safe for GitHub Pages, remains outside curated art inventory, and is covered by mapping/hash/runtime tests. Marine-life fallback rendering no longer depends on SVG, Lucide creature icons or CSS-drawn animal geometry.

## Active enhancement streams

### #60 — coherent creature-art remake programme — incomplete

The catalog records **40 keep / 0 provisional / 16 remake** after guarded promotion of 19 recorded approved replacements: Lane B's 9, Lane C's 6, and the final 4 accepted replacements. The earlier 21 keep sources remain selected. Source hashes and runtime manifests identify each promoted revision; all previous source files remain intact. This is a partial integration checkpoint; #60 remains open.

Sixteen species remain pending:

- five recovered Lane A review candidates still need explicit owner acceptance and normalization; their original 1254-pixel files are retained as historical inputs;
- three Lane C candidates are corrupt, and their exact originals are unavailable;
- all eight Lane D candidates remain unavailable.

The five recovered Lane A files must not be counted as owner-accepted until the explicit acceptance and normalization step is complete. The unavailable or corrupt candidates remain unresolved; no replacement files or verdicts should be invented to close the count.

The original 21 retained design-reference candidates remain the style authority listed in `CLAUDE.md`; biological authority remains `docs/CREATURE_ART_QA_REFERENCES.md` plus high-confidence species imagery. The source-art review documents lane candidate snapshots and preserves immutable source history. Catalog/runtime promotion and changes to the source verdicts remain an explicit integration step after acceptance.

Programme authority: `docs/CREATURE_ART_REMAKE_PROGRAMME.md`.

### #34 — derive transparent creature masters — deferred

Transparent raster derivation may start from approved realistic raster masters where the UI benefits from isolation. Preserve original masters and manually QA fins, antennae, spines, tentacles, translucent margins and other high-risk edges. Never auto-trace creature illustrations to SVG. This work is deferred while #60 source acceptance and integration remain incomplete.

### #14 — owner-device Pixel acceptance — open

Engineering/deployment acceptance is automated. Keep #14 open until physical Pixel evidence covers standalone launcher behavior, airplane-mode cached launch, real keyboard/cutout/gesture behavior, system Back and practical post-dive use.

## Intended sequence

1. complete explicit review/normalization for the five recovered Lane A candidates and resolve the three corrupt/unavailable Lane C and eight unavailable Lane D candidates;
2. complete cross-library review and integrate only accepted immutable replacements, tracking the integrated 40 keep / 16 remake state until the remaining sixteen are resolved;
3. promote accepted replacements through the guarded runtime pipeline and verify canonical variants;
4. consider #34 transparent-raster derivation from approved realistic masters where useful;
5. perform and record #14 physical Pixel acceptance when desired;
6. close parent/status items as appropriate;
7. consider creature-count expansion as a separate product decision.

## Durable boundaries

- The Dive is canonical personal history.
- Collection seen state, stats, discoveries, trips/milestones and place summaries are derived rather than independently persisted.
- Curated catalogue membership defines the Collection guide; logged sightings define seen state.
- User-created creatures require actual history and never affect curated guide progress.
- UI components consume `PoseidonStore`, not persistence internals.
- Curated marine content is replaceable enrichment, not personal history.
- `assets/source` is editorial input; `assets/creatures` is canonical runtime output.
- Marine-life artwork uses realistic HD raster masters; no new creature SVG/vector artwork.
- Content availability never prevents logging.
- Missing artwork remains a first-class supported state: curated missing/failed art uses neutral generated raster silhouettes, while user-created creatures use monograms; neither is approved species art.
- Common names dominate the primary UX.
- No fake rarity.
- Never gamify unsafe diving or wildlife interaction.

## Explicitly later / optional

Unless deliberately promoted into a new issue, photos/GoPro ingestion, PADI integration, dive-computer sync, in-app approval admin UI, social features, technical-diving analytics, global creature completeness, third-party log import and unsourced rarity are not current blockers.
