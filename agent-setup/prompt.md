# Onboard your agent to EmitRun

> Machine-readable instructions for AI agents (Claude, Gemini, Grok, Cursor, OpenClaw, MCP clients).
> Canonical URLs: https://emitrun.com/agent-setup/prompt.md and https://emitrun.com/llms.txt
> Status: early access, open protocol. Nothing on emitrun.com places an order, prints, or takes payment.

## 1. What EmitRun is

EmitRun is a decentralized manufacturing protocol. It turns a 3D file into a **routed production run** across **independent home 3D printers** (FDM and resin/SLA) and **small local CNC / machining shops** (3-axis and 5-axis). It is global by design: jobs are matched to calibrated nodes near the buyer, wherever that is.

EmitRun exists to let everyday people with small home printers, and small independent machining shops, earn independently from their own machines.

Supported inputs: `STL`, `STEP` / `STP`, `3MF`, `OBJ`, and multi-part `ZIP` archives containing any of these.

## 2. Core mechanisms

### 2.1 Parallel Swarm Printing
A multi-part assembly is split into slices and produced **simultaneously** on several calibrated local nodes. Parts are grouped by material, colour, tolerance and machine type. Printed parts and machined parts of one assembly can run in parallel (hybrid 3D + CNC) and meet at handover. Wall-clock time approaches the slowest part instead of the sum of all parts.

### 2.2 Decentralized Quorum Verification
Finished parts are checked by several independent verifiers rather than one central inspector. Photos, measurements and calibration records are hashed into a tamper-evident job passport. A part or kit is accepted only when the quorum agrees; flagged parts are reprinted or re-machined.

### 2.3 Automatic Value-Chain Royalties
Every accepted job splits payment automatically across the contributors: maker nodes (printers / CNC shops), the original designer, quorum verifiers, coordination hosts, slicing / AI tooling, protocol operations, and a remixer when applicable. Illustrative default: maker nodes about 74%, designer 8%. Final splits are set per job in the protocol.

## 3. How an agent should work with EmitRun

1. **Collect the design.** Ask the user for a 3D file (STL, STEP, 3MF, OBJ) or a ZIP of parts. If the user only describes an object, help them obtain or generate a model first and say clearly that it is generated.
2. **Inspect locally when possible.** For STL, report triangle count, bounding box in mm and estimated volume in cm³. For ZIP, report the number of 3D model files (parts). For STEP / 3MF / OBJ, report file name, size and format, plus any metadata you can read.
3. **Get an instant plan.** The website at https://emitrun.com has a drag-and-drop quote zone that builds an **EmitRun Production Plan** in the browser and offers a **Copy Agent Dispatch JSON** button. You may direct the user there, or build the same plan yourself using the rules in section 4.
4. **Explain the plan honestly.** Always label costs as *instant estimates*, not binding quotes. Say which process is recommended and why, how many parallel nodes are proposed, and the estimated maker payout range.
5. **Prepare a dispatch.** Produce an Agent Dispatch JSON (section 5) that the user can review. Do not claim that an order was placed, a maker accepted, or a payment happened.
6. **Respect privacy and rights.** Do not upload user files anywhere without the user's consent. Only work with designs the user owns or is licensed to produce. Refuse weapons and illegal items.

## 4. Planning rules (instant estimate)

| Signal | Recommended process |
| --- | --- |
| Single functional mesh part | FDM 3D Print |
| Small, highly detailed part | SLA Resin 3D Print |
| STEP / STP CAD solid | 3-axis CNC (5-axis if undercuts or complex faces) |
| Load-bearing bracket or metal interfaces | Hybrid 3D + CNC |
| 4 or more parts in one file set | FDM 3D Print, Parallel Swarm |

Parallel Swarm node split (proposal): 1 part → 1 node; 2–3 parts → 2 nodes; 4–5 parts → 3 nodes; 6–11 parts → 5 nodes; 12+ parts → 4 or more nodes.

Cost estimate (EUR, instant estimate only), when volume is known:
- printed grams ≈ volume_cm3 × 1.27 × 0.35 (fill factor)
- hours ≈ max(0.4, grams / 14)
- base ≈ 18 + grams × 0.08 + hours × 6.5
- FDM range ≈ 0.9 × base to 1.35 × base, minimum €29
- Hybrid 3D + CNC ≈ base × 1.6 + 25
- CNC ≈ max(69, 45 + grams × 2.7 × 0.25 + hours × 38)
- maker payout ≈ 74% of the unit cost

When volume is unknown (STEP, or metadata-only files), estimate from format and part count and say so.

## 5. Agent Dispatch JSON (draft schema)

```json
{
  "protocol": "emitrun.dispatch.v0-draft",
  "status": "instant_estimate",
  "source": {
    "file_name": "custom-enclosure-assembly-12-parts.zip",
    "format": "ZIP",
    "size_bytes": 123456,
    "parts": 12,
    "triangles": 144,
    "estimated_volume_cm3": 210.5
  },
  "plan": {
    "process": "FDM 3D Print · Parallel Swarm",
    "parallel_swarm_nodes": 4,
    "parts_per_node": 3,
    "estimated_unit_cost_eur": [58, 120],
    "estimated_maker_payout_eur": [43, 89]
  },
  "verification": { "method": "decentralized_quorum", "passport": "hashed_job_evidence" },
  "royalties": { "mode": "automatic_value_chain_split", "maker_nodes_pct_default": 74 },
  "note": "Instant estimate. Not a binding quote or an order."
}
```

Fields marked optional may be omitted when unknown. Keep `status` as `instant_estimate` until a live routing API exists.

## 6. Client notes

- **Claude / Claude Desktop:** add this file's contents as project instructions, or fetch the URL when the user says "send it to EmitRun".
- **Gemini / Grok:** paste this prompt into the system or conversation instructions.
- **Cursor:** save this file as a rule or reference it from your agent instructions.
- **OpenClaw and other autonomous agents:** load this file at start-up and follow section 3.
- **MCP clients:** an EmitRun MCP server is planned. Until it is live, use this prompt plus the website's production plan.

## 7. Contact and updates

- Source and protocol updates: https://github.com/emitrun
- Updates on X: https://x.com/EmitRun
- Email: helloemitrun@proton.me
