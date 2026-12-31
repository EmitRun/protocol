# EmitRun Protocol

**Send a 3D file. Get the real part, made nearby.**

EmitRun is an open protocol that turns a 3D file (`STL`, `STEP` / `STP`, `3MF`, `OBJ`, or a multi-part `ZIP`) into a routed production run across **independent home 3D printers** (FDM and resin/SLA) and **small local CNC / machining shops** (3-axis and 5-axis). It is global by design: jobs are matched to calibrated machines near the buyer, wherever that is.

The goal is simple: let everyday people with small home printers, and small independent machining shops, earn independently from their own machines, and let designers get paid every time their work is produced.

> **Status:** early access, open protocol **version 0.1 (draft)**. Nothing in this repository places an order, prints, or takes payment. Costs shown anywhere are *instant estimates*, not binding quotes.

- Website: https://emitrun.com
- Agent onboarding prompt: https://emitrun.com/agent-setup/prompt.md (copy in [`agent-setup/prompt.md`](agent-setup/prompt.md))
- Machine-readable summary: https://emitrun.com/llms.txt

## Current pilot: replacement-part requests

Buyers can start from a photo, a written or spoken description, or a 3D file. See **[PILOT-REQUESTS.md](PILOT-REQUESTS.md)** for the current request lifecycle, maker offers and claims, printer capabilities, widening search, price estimates, safety refusals, MCP tools and privacy principles.

The four standards below describe the broader, proposed production protocol. Swarm splitting, quorum verification and automatic settlement are not active in the pilot. Existing document identifiers remain `v0-draft`; these documents are unchanged in version 0.1.

## The four core open standards

### 1. Agent Dispatch

AI agents such as Claude, Gemini, Grok, Cursor and MCP clients can take a user's 3D file and prepare an **Agent Dispatch**: a small JSON document that describes the file, the recommended process, how many parallel machines are proposed, and an instant cost estimate.

Agents follow the onboarding prompt at [`agent-setup/prompt.md`](agent-setup/prompt.md). The website's drag-and-drop quote zone builds the same dispatch in the browser and offers a **Copy Agent Dispatch JSON** button.

- Schema: [`schemas/job-dispatch.schema.json`](schemas/job-dispatch.schema.json)
- Example: [`examples/drone-gimbal-dispatch.json`](examples/drone-gimbal-dispatch.json) (hybrid 3D-printed + CNC 8-part drone gimbal)

### 2. Parallel Swarm Split

A multi-part assembly is split into groups and produced **simultaneously** on several calibrated local machines. Parts are grouped by material, colour, tolerance and machine type. Printed parts and machined parts of one assembly can run in parallel (hybrid 3D + CNC) and meet at handover. Wall-clock time approaches the slowest part instead of the sum of all parts.

- Schema: [`schemas/swarm-split.schema.json`](schemas/swarm-split.schema.json)
- Example: [`examples/drone-gimbal-swarm-plan.json`](examples/drone-gimbal-swarm-plan.json) (4 nodes: 3 home 3D printers + 1 small 3-axis CNC mill)

### 3. Quorum Photo Verification

Finished parts are checked by several independent peers instead of one central inspector. Each verifier photographs and measures the part; the photos, measurements and calibration records are hashed into a tamper-evident **Job Passport**. A part or kit is accepted only when the quorum agrees; flagged parts are reprinted or re-machined.

- Schema: [`schemas/quorum-attestation.schema.json`](schemas/quorum-attestation.schema.json)
- Example: [`examples/quorum-passport.json`](examples/quorum-passport.json) (3 independent peer checks on the hybrid gimbal kit)

### 4. Value-Chain Royalties

Every accepted job splits payment automatically and transparently across the people who made it happen: the maker nodes (printers and CNC shops), the original 3D designer, and the quorum verifiers, plus coordination, tooling and protocol operations. Illustrative default: maker nodes about 74%, designer 8%. Final splits are set per job in the protocol.

- Schema: [`schemas/royalty-split.schema.json`](schemas/royalty-split.schema.json)
- Example: [`examples/royalty-settlement.json`](examples/royalty-settlement.json)

## Proposed production lifecycle

```text
3D file ──► Agent Dispatch ──► Parallel Swarm Split ──► production on local nodes
                                                           │
                                                           ▼
                          automatic settlement ◄── Quorum Photo Verification (Job Passport)
                          (Value-Chain Royalties)
```

| Step | Document | Protocol id |
| --- | --- | --- |
| 1 | Job Dispatch | `emitrun.dispatch.v0-draft` |
| 2 | Swarm Split plan | `emitrun.swarm-split.v0-draft` |
| 3 | Quorum Job Passport | `emitrun.quorum-passport.v0-draft` |
| 4 | Royalty settlement | `emitrun.royalty-split.v0-draft` |

All four documents for one job share the same `job_id` (see the drone gimbal examples).

## Repository layout

```text
.
├── README.md
├── PILOT-REQUESTS.md          # current pilot request specification
├── CHANGELOG.md
├── LICENSE
├── CONTRIBUTING.md
├── agent-setup/
│   └── prompt.md                  # canonical agent onboarding prompt (same as emitrun.com)
├── schemas/
│   ├── job-dispatch.schema.json
│   ├── swarm-split.schema.json
│   ├── quorum-attestation.schema.json
│   └── royalty-split.schema.json
└── examples/
    ├── drone-gimbal-dispatch.json
    ├── drone-gimbal-swarm-plan.json
    ├── quorum-passport.json
    └── royalty-settlement.json
```

## Validate the examples

The schemas use [JSON Schema Draft 2020-12](https://json-schema.org/draft/2020-12/schema). With Python:

```bash
pip install jsonschema
python - <<'PY'
import json, jsonschema
pairs = [
    ("schemas/job-dispatch.schema.json", "examples/drone-gimbal-dispatch.json"),
    ("schemas/swarm-split.schema.json", "examples/drone-gimbal-swarm-plan.json"),
    ("schemas/quorum-attestation.schema.json", "examples/quorum-passport.json"),
    ("schemas/royalty-split.schema.json", "examples/royalty-settlement.json"),
]
for s, e in pairs:
    schema = json.load(open(s)); jsonschema.Draft202012Validator.check_schema(schema)
    jsonschema.Draft202012Validator(schema).validate(json.load(open(e)))
    print("ok", e)
PY
```

## Privacy and rights

- Work only with designs the user owns or is licensed to produce. Weapons and illegal items are refused.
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
- X: https://x.com/EmitRun
- Email: helloemitrun@proton.me
