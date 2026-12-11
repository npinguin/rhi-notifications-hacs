# RHI Notifications frontend corresponding source

Approval: GRANTED
License: GPL-3.0-only

Owner approval 2026-11-15: the domain-owned presentation source and combined
frontend are licensed GPL-3.0-only. This grant is limited to the frontend and
its corresponding source. The independently loaded backend/business logic
and Home Assistant adapters remain outside that frontend source grant.
Third-party rights remain unchanged.

**New canonical 2172 × 724 Hero acceptance (2026-11-22).** The shared
Premium-family Hero master is exactly 2172 × 724 px (3:1), with original
source provenance, focal/copy-safe metadata and owner-approved real HA
rendering. This replaces the former 2400 × 800 master rule; it does not
retroactively approve or rewrite existing packaged images. Four 2172×724 native-dimension full-scene images are now committed as separate, exact-size package-local WebP candidates; all remain candidate_unreviewed.
All source/package byte changes and final visual sign-off remain separate
release evidence; HACS publication is not authorized by this change.

## Build inputs
- `notifications-card.js`: domain presentation source.
- `build.mjs`: deterministic assembly into the integration's frontend.
- `vendor/rhi-ux-core.js` and `vendor/rhi-ux-core.css`: exact pinned Core artifacts.
- `CORE_LOCK.json`: version, source revision and hashes.

The original Core preferred source, license, build script, CSS, JavaScript and
branding asset are publicly accessible at the exact revision:
https://github.com/npinguin/rhi-ux-core/tree/72cdf6e3528c3d43bb324c863413d7fa96ef92a5

Run Core's build script there with Node.js >=20 to recreate the pinned inputs.
The complete license text is in the integration frontend folder. To reproduce
the final card from the public HACS checkout, run
`node frontend-source/build.mjs` at the repository root. This rebuilds only
the frontend; no backend source or compiler is needed.

## Domain-owned Notifications image candidates — visual GO pending

Four distinct 2172 × 724 px generated photographic household scenes are included as exact source/package WebP bytes for Inbox, Events, History and Settings. The image for Events is an independent complete scene, not the earlier 1073×344 door collage crop. The manifest records source filenames, SHA256, original image pixel dimensions and focal/copy-safe metadata. Historic 2400×800 enlarged renditions have been replaced. These candidates are not visual sign-off: licensed-original provenance, 390/1024/1600 actual Home Assistant render, accessibility and user acceptance remain mandatory. Public staging remains blocked while status is candidate_unreviewed; no release or site cutover is implied.
