# Changelog

## Unreleased

- Added DRAFT `emitrun.dispatch.v0.1-draft` JSON Schema and example for the instant-estimate payload. Unknown values are null, never 0. `emitrun.dispatch.v0-draft` is superseded but still accepted.
- Reconciled supported files with the live site: STL, 3MF and STEP only, 25 MB per file. ZIP is excluded; OBJ is planned. Advanced in-browser inspection and mesh repair currently work for STL only.
- Replaced the drone-gimbal examples with a low-risk desk cable-management kit, matching the Terms' prohibited list.
- Marked LIVE vs DRAFT surfaces in the README and schema descriptions. The agent prepares a request; it does not dispatch production jobs.
- Added draft `maker-capabilities` and `part-passport` schemas and examples.
- Default currency is USD. The platform fee is a percentage; no fee number is published.
- Added a GitHub Actions workflow that validates every example against its schema.

## 0.1 (draft) — 2026-12-31

- Added [PILOT-REQUESTS.md](PILOT-REQUESTS.md): request lifecycle and statuses, signed job offers and first-claim-wins, maker printer capabilities, widening search, USD price estimate, safety refusals, MCP tools and privacy principles.
- Distinguished the current pilot from the proposed production flow. Existing document schemas are unchanged.

## 0 (draft) — 2026-12-24

- Initial public release: Agent Dispatch, Parallel Swarm Split, Quorum Photo Verification and Value-Chain Royalties.
