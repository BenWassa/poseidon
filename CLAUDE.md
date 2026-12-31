# Poseidon — Claude context

Before implementation, read:

1. `PRODUCT.md`
2. `docs/PRD.md`
3. `docs/PROJECT_STATUS.md`
4. `docs/APPLICATION.md`
5. `docs/CONTENT_AND_ASSETS.md`
6. `AGENTS.md`
7. for any creature-art generation/replacement work: `docs/CREATURE_ART_PRODUCTION_WORKFLOW.md`
8. the GitHub issue you are executing

Poseidon is primarily a **personal-use recreational dive journal**, not a public-growth startup product.

The application is already integrated on `main`; do not restart stack selection or recreate the former external prototype architecture. Current authority is React + Vite + TypeScript + Tailwind CSS v4 in `apps/web`, backed by the framework-independent `PoseidonStore` in `packages/domain`.

The north-star flow is implemented:

`Open app → Log Dive → choose creatures visually → save → Home/Journal → Collection → restart offline → history remains.`

Key product laws:

- accumulated personal history is the main character;
- the Dive is canonical personal history;
- every dive belongs in the record;
- creatures are the emotional centre;
- creature logging is a delightful visual gallery with common names;
- content/artwork availability must never prevent logging;
- core use must tolerate no network;
- missing artwork is a first-class state;
- never invent rarity;
- do not gamify unsafe diving or wildlife interaction;
- do not bloat the product into PADI integration, photo management, social networking or technical dive software.

Current residual work is tracked under issue #5 and the child issues listed in `docs/PROJECT_STATUS.md`. Preserve completed #2/#3/#4/#6 work unless the active issue explicitly requires a compatible extension.

## Current creature-art editorial review

For any new or replacement creature artwork, `docs/CREATURE_ART_PRODUCTION_WORKFLOW.md` is mandatory execution authority. Its generate/review -> publish/document separation, independent-file rule, owner approval gate, immutable revisions, per-species commits and lane-branch model apply even when older issue text says otherwise.

The 2026-09-18 owner review and 2026-09-24 squid reclassification established **21 keep / 35 remake**. After the 2026-10-01 partial approved-source integration and the 2026-12-31 Lane A integration, the current catalog authority is **45 keep / 11 remake** in `assets/source/creatures/catalog.json`. `remake` means the current source candidate cannot be promoted or replaced until a new immutable candidate has passed review. The app (`apps/web/src/data/content.ts`) cross-references this catalog at load time and renders the neutral family-morphology fallback silhouette for any `remake`-flagged creature instead of its rejected art, even though the on-disk `assets/creatures/<id>/manifest.json` still says `curated`; the creature itself is never removed from logging or browsing. Do not overwrite existing source revisions; add `candidate-vN.webp` revisions and update the catalog only after review.

The durable design-reference set remains the original 21 retained candidates: banded coral shrimp, Caribbean spiny lobster, French angelfish, great barracuda, green moray, green sea turtle, hawksbill sea turtle, juvenile spotted drum, longsnout seahorse, longspine sea urchin, Nassau grouper, nurse shark, porcupinefish, queen angelfish, queen triggerfish, schoolmaster snapper, sergeant major, southern stingray, stoplight parrotfish, trumpetfish and yellowtail snapper. New/replacement creature art should match this set’s realism, underwater lighting, composition, texture and card-scale readability.

`BenWassa/liebestraum` remains the strongest product ancestor for memory-first hierarchy and accumulated-history UX. Learn from it selectively; do not clone its visual design or assume its Firebase/photo architecture belongs here.
