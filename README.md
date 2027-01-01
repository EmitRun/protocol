# EmitRun Protocol

**Send a 3D file. Get the real part, made nearby.**

EmitRun is an open protocol for local making. A buyer (or their AI agent) can drop a 3D file (`STL`, `3MF`, or `STEP` / `STP`) for an in-browser quote preview, or send a replacement-part request. Independent home 3D printers (FDM and resin/SLA) and small local CNC / machining shops are the intended production network.

The goal is simple: let everyday people with small home printers, and small independent machining shops, earn independently from their own machines, and let designers get paid every time their work is produced.

> **Status:** invite-only pilot, open protocol **version 0.1 (draft)**. The live site can preview a quote, accept intake forms, and run a remote MCP server. Swarm splitting, quorum attestation, royalty settlement, automatic production dispatch, and payouts are **draft**. An agent can prepare a request. It does not dispatch production jobs. During the pilot nothing is charged yet. Costs shown anywhere are *instant estimates*, not binding quotes.

- Website: https://emitrun.com
- Agent onboarding prompt: https://emitrun.com/agent-setup/prompt.md (copy in [`agent-setup/prompt.md`](agent-setup/prompt.md))
- Machine-readable summary: https://emitrun.com/llms.txt
- Pilot terms: https://emitrun.com/terms

## What is live vs draft

| Surface | Status | Notes |
| --- | --- | --- |
| In-browser quote preview | **LIVE** | Drop one STL, 3MF, or STEP file (up to 25 MB). Estimates in USD by default. |
| Buyer and maker intake forms | **LIVE** | https://emitrun.com/#intake. A request is unpaid during the pilot. |
| Remote MCP server | **LIVE** | `https://emitrun.com/mcp`: `search_parts`, `get_estimate`, `search_printers`, `request_part`, `check_request_status`, `cancel_request`. |
| Agent Dispatch JSON | **LIVE** as an estimate document | The quote preview can copy dispatch JSON. It is not an order. v0.1-draft is the current draft shape; v0-draft is superseded but still accepted. |
| Swarm split | **DRAFT** | Parallel production across nodes is protocol design. |
| Quorum attestation | **DRAFT** | Peer photo checks and Job Passports are not active in the pilot. |
| Royalty settlement | **DRAFT** | Automatic value-chain splits are not live. |
| Automatic production dispatch | **DRAFT** | Nearby makers may be alerted about a *request*; the protocol does not dispatch production jobs. |
| Payouts | **DRAFT** | During the invite-only pilot nothing is charged yet. |

The agent prepares a request. It does not dispatch production jobs yet.

## Supported files

Site intake accepts **STL, 3MF, and STEP** only: one file, up to **25 MB** per file.

- **ZIP is excluded on purpose.** An archive can hide G-code or files far larger than the stated limit.
- **OBJ is planned** for a later version. It is not accepted today.
- Advanced in-browser inspection and mesh repair currently work for **STL only**. 3MF and STEP can be uploaded for a request; they do not get the same local mesh workbench.

G-code and machine files are not accepted.

## Current pilot: replacement-part requests

Buyers can start from a photo, a written or spoken description, or a 3D file. See **[PILOT-REQUESTS.md](PILOT-REQUESTS.md)** for the current request lifecycle, maker offers and claims, printer capabilities, widening search, price estimates, safety refusals, MCP tools and privacy principles.

The four standards below describe the broader, proposed production protocol. Swarm splitting, quorum verification and automatic settlement are not active in the pilot. Existing document identifiers remain `v0-draft`.

Prohibited parts follow the [Early-Access Pilot Terms](https://emitrun.com/terms), including safety-critical aerospace, aviation or **drone** parts whose failure could cause injury. Examples in this repository use low-risk household and desk parts only.

## Currency and fees

- Default currency is **USD**. The website can convert the same estimate to EUR or GBP for display.
- At launch, the buyer is planned to see the full price upfront. EmitRun takes a **platform fee that is a percentage**; **no fee percentage is published**. The rest goes to the maker.
- During the invite-only pilot nothing is charged yet.

## The four core open standards

### 1. Agent Dispatch — LIVE as an estimate document; v0.1-draft schema is DRAFT

AI agents such as Claude, Gemini, Grok, Cursor and MCP clients can take a user's 3D file and prepare an **Agent Dispatch**: a JSON document that describes the file and an instant cost estimate.

Agents follow the onboarding prompt at [`agent-setup/prompt.md`](agent-setup/prompt.md). The website's drag-and-drop quote zone builds a dispatch in the browser and offers a **Copy Agent Dispatch JSON** button.

This document is an instant estimate. It is not an order, and it does not dispatch production. Unknown numeric or boolean values are `null`, never `0` used as a stand-in.

**Current draft:** `emitrun.dispatch.v0.1-draft`

- Schema: [`schemas/job-dispatch-v0.1-draft.schema.json`](schemas/job-dispatch-v0.1-draft.schema.json)
- Example: [`examples/desk-cable-comb-dispatch-v0.1.json`](examples/desk-cable-comb-dispatch-v0.1.json) (single STL desk cable comb)

**Superseded but accepted:** `emitrun.dispatch.v0-draft`

- Schema: [`schemas/job-dispatch.schema.json`](schemas/job-dispatch.schema.json)
- Example: [`examples/desk-cable-kit-dispatch.json`](examples/desk-cable-kit-dispatch.json) (hybrid 3D-printed + CNC 7-part desk cable-management kit)

### 2. Parallel Swarm Split — DRAFT

A multi-part assembly is split into groups and produced **simultaneously** on several calibrated local machines. Parts are grouped by material, colour, tolerance and machine type. Printed parts and machined parts of one assembly can run in parallel (hybrid 3D + CNC) and meet at handover. Wall-clock time approaches the slowest part instead of the sum of all parts.

This flow is not active in the pilot.

- Schema: [`schemas/swarm-split.schema.json`](schemas/swarm-split.schema.json)
- Example: [`examples/desk-cable-kit-swarm-plan.json`](examples/desk-cable-kit-swarm-plan.json) (4 nodes: 3 home 3D printers + 1 small 3-axis CNC mill)

### 3. Quorum Photo Verification — DRAFT

Finished parts are checked by several independent peers instead of one central inspector. Each verifier photographs and measures the part; the photos, measurements and calibration records are hashed into a tamper-evident **Job Passport**. A part or kit is accepted only when the quorum agrees; flagged parts are reprinted or re-machined.

A hash proves **record integrity**, not physical quality. Self-reported inspection and independently verified inspection must stay distinct.

- Schema: [`schemas/quorum-attestation.schema.json`](schemas/quorum-attestation.schema.json)
- Example: [`examples/quorum-passport.json`](examples/quorum-passport.json) (3 independent peer checks on the desk cable-management kit)

### 4. Value-Chain Royalties — DRAFT

The protocol is designed so that every accepted job can later split payment across the people who made it happen: the maker nodes (printers and CNC shops), the original 3D designer, and the quorum verifiers, plus coordination, tooling and protocol operations. Illustrative default in the draft schema: maker nodes about 74%, designer 8%. Final splits would be set per job. Automatic settlement and payouts are not live.

- Schema: [`schemas/royalty-split.schema.json`](schemas/royalty-split.schema.json)
- Example: [`examples/royalty-settlement.json`](examples/royalty-settlement.json)

## Draft records for makers and parts

These two documents are also **draft**. They are not collected or published by the live site today.

### Maker capabilities — DRAFT

A maker node can describe what it can make, without a street address: country, coarse region, delivery modes, printers, materials, claimed tolerance, lead time, and whether it is accepting jobs.

- Schema: [`schemas/maker-capabilities.schema.json`](schemas/maker-capabilities.schema.json)
- Example: [`examples/maker-capabilities.example.json`](examples/maker-capabilities.example.json)

### Part passport — DRAFT

A part passport records one produced part: design hash, revision, material, process, maker and machine ids, inspection, buyer acceptance, and a history of events. Inspection must say whether measurements are **self-reported** or **verified**. A `design_sha256` (or any other hash) proves that the recorded bytes have not changed. It does not prove that the physical part is in tolerance, safe, or as described.

- Schema: [`schemas/part-passport.schema.json`](schemas/part-passport.schema.json)
- Example: [`examples/part-passport.example.json`](examples/part-passport.example.json)

## Proposed production lifecycle (draft)

```text
3D file ──► Agent Dispatch (estimate) ──► Parallel Swarm Split ──► production on local nodes
                                                                      │
                                                                      ▼
                                     automatic settlement ◄── Quorum Photo Verification (Job Passport)
                                     (Value-Chain Royalties)
```

| Step | Document | Protocol id | Status |
| --- | --- | --- | --- |
| 1 | Job Dispatch | `emitrun.dispatch.v0.1-draft` (v0-draft superseded but accepted) | LIVE as an estimate document; v0.1 schema is DRAFT |
| 2 | Swarm Split plan | `emitrun.swarm-split.v0-draft` | DRAFT |
| 3 | Quorum Job Passport | `emitrun.quorum-passport.v0-draft` | DRAFT |
| 4 | Royalty settlement | `emitrun.royalty-split.v0-draft` | DRAFT |

All four documents for one job share the same `job_id` (see the desk cable-management kit examples).

## Roadmap to a production API

These items are **planned**. They are not live claims.

- Versioned HTTP endpoints
- Authentication
- Capability discovery
- Job create and accept
- Status webhooks
- Cancellation and timeouts
- Idempotency keys
- A documented error format
- Signed records
- Rate limits
- A sandbox environment

The current keyless pilot endpoints (`/api/agent/*` and `/mcp`) are an invite-only request path, not this production API.

## Repository layout

```text
.
├── README.md
├── PILOT-REQUESTS.md          # current pilot request specification
├── CHANGELOG.md
├── LICENSE
├── CONTRIBUTING.md
├── package.json
├── scripts/
│   └── validate-examples.mjs  # validate every example against its schema
├── .github/workflows/
│   └── validate-examples.yml
├── agent-setup/
│   └── prompt.md                  # agent onboarding prompt
├── schemas/
│   ├── job-dispatch.schema.json
│   ├── job-dispatch-v0.1-draft.schema.json
│   ├── swarm-split.schema.json
│   ├── quorum-attestation.schema.json
│   ├── royalty-split.schema.json
│   ├── maker-capabilities.schema.json
│   └── part-passport.schema.json
└── examples/
    ├── desk-cable-kit-dispatch.json
    ├── desk-cable-comb-dispatch-v0.1.json
    ├── desk-cable-kit-swarm-plan.json
    ├── quorum-passport.json
    ├── royalty-settlement.json
    ├── maker-capabilities.example.json
    └── part-passport.example.json
```

## Validate the examples

The schemas use [JSON Schema Draft 2020-12](https://json-schema.org/draft/2020-12/schema). GitHub Actions runs the same check on every push and pull request.

```bash
npm install
npm test
```

With Python instead:

```bash
pip install jsonschema
python - <<'PY'
import json, jsonschema
pairs = [
    ("schemas/job-dispatch.schema.json", "examples/desk-cable-kit-dispatch.json"),
    ("schemas/job-dispatch-v0.1-draft.schema.json", "examples/desk-cable-comb-dispatch-v0.1.json"),
    ("schemas/swarm-split.schema.json", "examples/desk-cable-kit-swarm-plan.json"),
    ("schemas/quorum-attestation.schema.json", "examples/quorum-passport.json"),
    ("schemas/royalty-split.schema.json", "examples/royalty-settlement.json"),
    ("schemas/maker-capabilities.schema.json", "examples/maker-capabilities.example.json"),
    ("schemas/part-passport.schema.json", "examples/part-passport.example.json"),
]
for s, e in pairs:
    schema = json.load(open(s)); jsonschema.Draft202012Validator.check_schema(schema)
    jsonschema.Draft202012Validator(schema).validate(json.load(open(e)))
    print("ok", e)
PY
```

## Privacy and rights

- Work only with designs the user owns or is licensed to produce. Weapons, illegal items, and every other part on the [prohibited list](https://emitrun.com/terms) are refused.
- Do not upload user files anywhere without the user's consent.
- Examples in this repository are illustrative. Node, verifier and designer ids are pseudonymous; no personal data belongs in protocol documents.

## Contributing

Makers, CNC shops, CAD designers and AI agent builders are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE) © 2026 EmitRun

## Links

- Website: https://emitrun.com
- Agent setup: https://emitrun.com/agent-setup/prompt.md
- LLM summary: https://emitrun.com/llms.txt
- Terms: https://emitrun.com/terms
- X: https://x.com/EmitRun
- Email: hello@emitrun.com
