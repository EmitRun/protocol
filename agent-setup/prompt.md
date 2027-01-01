# Onboard your agent to EmitRun

> Machine-readable instructions for AI agents (Claude, Gemini, Grok, Cursor, OpenClaw, MCP clients).
> Canonical URLs: https://emitrun.com/agent-setup/prompt.md and https://emitrun.com/llms.txt
> Status: invite-only pilot. Quote preview, intake forms and the remote MCP server are live. Swarm split, quorum attestation, royalty settlement, automatic production dispatch and payouts are draft. During the pilot nothing is charged yet.

## 1. What EmitRun is

EmitRun is a decentralized manufacturing protocol. Today a 3D file can be previewed for an instant estimate, and a buyer or agent can send a replacement-part request to nearby independent home 3D printers (FDM and resin/SLA) and small local CNC / machining shops. Automatic production routing remains draft. It is global by design: matching uses a coarse area near the buyer, wherever that is.

EmitRun exists to let everyday people with small home printers, and small independent machining shops, earn independently from their own machines.

Supported inputs: `STL`, `3MF`, `STEP` / `STP` — one file, up to 25 MB per file. ZIP is excluded (an archive can hide G-code or oversized files). OBJ is planned for a later version. Advanced in-browser inspection and mesh repair currently work for STL only.

## 2. Core mechanisms

These mechanisms are **draft** protocol design. They are not live production services.

### 2.1 Parallel Swarm Printing (DRAFT)
A multi-part assembly is split into slices and produced **simultaneously** on several calibrated local nodes. Parts are grouped by material, colour, tolerance and machine type. Printed parts and machined parts of one assembly can run in parallel (hybrid 3D + CNC) and meet at handover. Wall-clock time approaches the slowest part instead of the sum of all parts.

### 2.2 Decentralized Quorum Verification (DRAFT)
Finished parts are checked by several independent verifiers rather than one central inspector. Photos, measurements and calibration records are hashed into a tamper-evident job passport. A hash proves record integrity, not physical quality. A part or kit is accepted only when the quorum agrees; flagged parts are reprinted or re-machined.

### 2.3 Automatic Value-Chain Royalties (DRAFT)
Protocol design (not live yet during the unpaid pilot): designed so each accepted job splits payouts automatically across contributors once paid runs launch. Contributors: maker nodes (printers / CNC shops), the original designer, quorum verifiers, coordination hosts, slicing / AI tooling, protocol operations, and a remixer when applicable. Illustrative default: maker nodes about 74%, designer 8%. Final splits are set per job in the protocol. The live platform fee is a percentage; no fee number is published.

## 3. How an agent should work with EmitRun

1. **Collect the design.** Ask the user for a 3D file (STL, 3MF or STEP; one file, up to 25 MB per file). ZIP is not accepted. OBJ is planned. If the user only describes an object, help them obtain or generate a model first and say clearly that it is generated.
2. **Inspect locally when possible.** For STL, report triangle count, bounding box in mm and estimated volume in cm³. Advanced in-browser inspection and mesh repair currently work for STL only. For STEP / 3MF, report file name, size and format, plus any metadata you can read.
3. **Get an instant plan.** The website at https://emitrun.com has a drag-and-drop quote zone that builds an **EmitRun Production Plan** in the browser and offers a **Copy Agent Dispatch JSON** button. You may direct the user there, or build the same plan yourself using the rules in section 4.
4. **Explain the plan honestly.** Always label costs as *instant estimates*, not binding quotes. Default currency is USD. Say which process is recommended and why, how many parallel nodes are proposed, and the estimated maker payout range.
5. **Prepare a request.** Produce an Agent Dispatch JSON (section 5) that the user can review, or send an unpaid request through the intake form or MCP `request_part` after the user approves. The agent prepares a request. It does not dispatch production jobs. Do not claim that an order was placed, a maker accepted, or a payment happened.
6. **Respect privacy and rights.** Do not upload user files anywhere without the user's consent. Only work with designs the user owns or is licensed to produce. Refuse weapons, illegal items, drone or other safety-critical parts, and every other part listed under "Pilot legal guardrails" (section 8).

## 3A. AI CAD → EmitRun Pilot Workflow (build123d / OpenSCAD / STEP)

A practical handoff path for agents that design hardware. Everything below is local to the user's device until a human decides to share it.

1. **Generate the CAD.** Design the part in code (for example `build123d` Python or OpenSCAD) or start from an existing STEP / STL file. Export an STL for mesh checks; keep the STEP if CNC machining is likely.
2. **Run a local DFM check.** Open https://emitrun.com/#quote and drop the STL. The in-browser **DFM & Machine Fit Check** reads the real mesh and reports the bounding box in mm, triangle count, estimated solid volume in cm³, steep-overhang share, open / non-manifold edges, thin or tall-shape warnings, and bed-fit for Bambu X1C / P1S (256³ mm), Voron 2.4 / Trident (350³ mm), Prusa XL (360³ mm) and a 3-axis desktop CNC (300×200×80 mm). These are automated hints, not a print guarantee.
3. **Save the EmitRun Day-1 Job Card.** Click **Download Day-1 Job Card (.md)**. It is generated in the browser (no upload) and lists the part, geometry, DFM hints, compatible machines, and the pilot checklist: manual start only after a bed-clear photo, then 3-angle verification photos before handoff.
4. **Hand off to a human.** Point the user to https://emitrun.com/#intake?tab=buyer. Only the human submits the pilot quote request, after adding city or postal area, choosing local pickup or local shipping, and accepting the pilot terms. An optional broken-part photo stays in the browser. A human reviews feasibility when the request is reviewed.

**Honest status:** EmitRun is an invite-only, early-access **unpaid pilot**, opening city by city wherever makers join. **LIVE:** quote preview, intake forms, and the remote MCP server (`search_parts`, `get_estimate`, `request_part`, `check_request_status`, plus `search_printers` and `cancel_request`). **DRAFT:** swarm split, quorum attestation, royalty settlement, automatic production dispatch, and payouts. Nearby makers may be alerted about a request; the team confirms the match. The agent prepares a request. It does not dispatch production jobs. Do not claim that a paid order happened. During the invite-only pilot nothing is charged yet. Show the full price upfront. EmitRun takes a platform fee that is a percentage; no fee number is published. The rest goes to the maker. Default currency is USD. Do not promise “printed in X hours” until a local maker confirms availability. At launch, buyers are planned to pay with card (via Stripe), Apple Pay, Google Pay, or PayPal.

### Why local and photo-verified (pilot design)
Overseas fabrication often means a 7–10 day shipping wait, few or no mid-run photos, and problems discovered only on arrival. EmitRun's pilot is **designed for** splitting multi-part jobs across nearby enclosed printers and idle local CNC shops (one public shop-floor study measured about 27% actual CNC metal-cutting time versus 65% perceived), with manual starts after a bed-clear photo and 3-angle verification photos before handoff. These are pilot design targets, not a live service.

## 4. Planning rules (instant estimate)

| Signal | Recommended process |
| --- | --- |
| Single functional mesh part | FDM 3D Print |
| Small, highly detailed part | SLA Resin 3D Print |
| STEP / STP CAD solid | 3-axis CNC (5-axis if undercuts or complex faces) |
| Load-bearing bracket or metal interfaces | Hybrid 3D + CNC |
| 4 or more parts in one file set | FDM 3D Print, Parallel Swarm |

Parallel Swarm node split (proposal): 1 part → 1 node; 2–3 parts → 2 nodes; 4–5 parts → 3 nodes; 6–11 parts → 5 nodes; 12+ parts → 4 or more nodes.

Cost estimate (USD by default, instant estimate only), when volume is known:
- printed grams ≈ volume_cm3 × 1.27 × 0.35 (fill factor)
- hours ≈ max(0.4, grams / 14)
- base ≈ 18 + grams × 0.08 + hours × 6.5
- FDM range ≈ 0.9 × base to 1.35 × base, minimum $29
- Hybrid 3D + CNC ≈ base × 1.6 + 25
- CNC ≈ max(69, 45 + grams × 2.7 × 0.25 + hours × 38)
- maker payout ≈ 74% of the unit cost
- The website displays USD by default and can convert the same estimate to EUR or GBP for display.

When volume is unknown (STEP, or metadata-only files), estimate from format and part count and say so.

## 5. Agent Dispatch JSON (draft schema)

The current draft protocol id is `emitrun.dispatch.v0.1-draft` ([schema](../schemas/job-dispatch-v0.1-draft.schema.json)). Unknown values are `null`, never `0`. The earlier `emitrun.dispatch.v0-draft` document is superseded but still accepted. The sample below is the v0 shape.

```json
{
  "protocol": "emitrun.dispatch.v0-draft",
  "status": "instant_estimate",
  "source": {
    "file_name": "custom-enclosure-assembly-12-parts.3mf",
    "format": "3MF",
    "size_bytes": 123456,
    "parts": 12,
    "triangles": 144,
    "estimated_volume_cm3": 210.5
  },
  "plan": {
    "process": "FDM 3D Print · Parallel Swarm",
    "parallel_swarm_nodes": 4,
    "parts_per_node": 3,
    "currency": "USD",
    "estimated_unit_cost_usd": [58, 120],
    "estimated_maker_payout_usd": [43, 89],
    "estimated_unit_cost_eur": [53, 110],
    "estimated_maker_payout_eur": [40, 82]
  },
  "verification": { "method": "decentralized_quorum", "passport": "hashed_job_evidence" },
  "royalties": { "mode": "automatic_value_chain_split", "maker_nodes_pct_default": 74 },
  "note": "Instant estimate. Not a binding quote or an order."
}
```

For v0.1-draft, unknown values are `null`, never `0`. For the superseded v0 document, fields marked optional may be omitted when unknown. Keep `status` as `instant_estimate` until a live routing API exists.

## 6. Client notes

- **Claude / Claude Desktop:** add this file's contents as project instructions, or fetch the URL when the user says "send it to EmitRun".
- **Gemini / Grok:** paste this prompt into the system or conversation instructions.
- **Cursor:** save this file as a rule or reference it from your agent instructions.
- **OpenClaw and other autonomous agents:** load this file at start-up and follow section 3.
- **MCP clients:** the remote MCP server is live at `https://emitrun.com/mcp` (no API key). Tools: `search_parts`, `get_estimate`, `search_printers`, `request_part`, `check_request_status`, `cancel_request`. Call `request_part` only after the user approves.

## 7. Contact and updates

- Source and protocol updates: https://github.com/emitrun
- Updates on X: https://x.com/EmitRun
- Email: hello@emitrun.com

## 8. Pilot legal guardrails (pilot_legal_guardrails · pilot-v0.3)

- **Status:** EmitRun is an early-stage experimental pilot and an unpaid expression-of-interest service. It is not verified production.
- **No paid orders during the pilot:** Nearby makers may be alerted about a request, and the team confirms the match. During the invite-only pilot nothing is charged yet. The agent prepares a request; it does not dispatch production jobs. Never tell a user that a paid order, booking, payment or maker acceptance happened.
- **Estimates only:** Treat every price, payout, split and timeline as an illustrative estimate, not a binding quote or a promise of income.
- **Human acceptance required:** Only a human can submit the maker or buyer form, and only after reading and ticking acceptance of the Early-Access Pilot Terms (https://emitrun.com/terms) and Privacy Notice (https://emitrun.com/privacy). Do not submit forms on a user's behalf without their explicit instruction.
- **Prohibited parts — refuse and explain:** weapons, firearms and firearm parts, ammunition and explosives; medical, dental, implant, prosthetic or protective-equipment devices; food-, drink-, medicine- or cosmetics-contact items; children's toys and childcare articles; safety-critical aerospace, aviation or drone parts, automotive, lifting, climbing, pressure, gas or high-voltage parts; lock-bypass, skimming or other illegal items; export-controlled designs; and designs that infringe someone else's IP.
- **Files and privacy:** Keep the user's 3D files local unless the user explicitly agrees to share them. Do not invent or add personal data. Do not include home addresses, phone numbers or payment details in any submission.
- **Rights:** Only work with designs the user owns or is licensed to use.
- **Full terms:** https://emitrun.com/terms · Privacy: https://emitrun.com/privacy · Machine-readable: https://emitrun.com/terms.json · Contact: hello@emitrun.com
