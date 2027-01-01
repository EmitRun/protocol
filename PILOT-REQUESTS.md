# EmitRun replacement-part requests

**Protocol version 0.1 (draft), 31 December 2026**

This document describes how replacement-part requests work in the EmitRun early-access pilot. Any implementation can follow it. The four document standards in the [README](README.md) remain a draft for later production flows; parallel swarm splitting, quorum verification and automatic royalty settlement are not active in the pilot. A pilot request is an unpaid expression of interest: it does not place a paid order or take payment. Nearby makers may be alerted about a request; the team confirms the match. An agent prepares a request. It does not dispatch production jobs.

Site intake accepts STL, 3MF and STEP only: one file, up to 25 MB per file. ZIP is excluded. OBJ is planned for a later version. Advanced in-browser inspection and mesh repair currently work for STL only. Default currency is USD. The platform fee is a percentage; no fee number is published.

## 1. Request lifecycle

A buyer starts a request with a photo, a typed or spoken description, a 3D file or link, or through an AI agent. The request passes the safety check before any maker is contacted, and receives a pseudonymous reference.

An implementation may start searching as soon as the buyer chooses a part, before the buyer finishes the form. This creates a **draft** with no buyer contact. A maker can reserve a draft, but sees no buyer contact. If the buyer does not submit the draft within **10 minutes**, it is cancelled and closed.

| Status | Meaning |
| --- | --- |
| `received` | The request has been submitted and the search for a maker has started. |
| `reviewing` | A person is reviewing the request and looking for a suitable maker. |
| `maker_matched` | A maker has been matched manually. |
| `claimed` | The first eligible maker accepted the request. |
| `quoted` | A quote was sent to the buyer by email. |
| `closed` | The request is closed or cancelled. The search does not continue. |

Not every request passes through every status. A claimed request can still be closed later.

Search progress is recorded separately:

| Search stage | Meaning |
| --- | --- |
| `1` | Postal prefix (or country-wide start) |
| `2` | Wider region |
| `3` | Whole country |
| `4` | Finished: claimed, closed, cancelled or all stages done |

## 2. Job offers and claims

- Each offer goes to one eligible maker by notification or email. It describes the part, the rough area and a price estimate. It contains no buyer contact details.
- Each maker receives a request **at most once**. At most **5 makers** are contacted per search stage.
- The offer link is **signed** and binds the claim action to one request and one maker. Claim links expire after **14 days**. Tampered, wrong-purpose or expired links are rejected.
- Opening the link only shows the job and a confirmation button, so automated link scanners cannot claim it. Confirming the offer performs the claim.
- **First confirmed claim wins.** Claims must be recorded atomically so that only one maker can win, including when claims arrive at the same time. Later makers are told the job is already taken.
- A claim sets the status to `claimed` and stops the search immediately.
- The buyer's contact details are shared with the winning maker only after **both** the buyer has submitted the request and that maker has claimed it. The buyer is told that a maker accepted.
- If the request is a draft, the first claim **reserves** it. Contact details are shared once the buyer submits.
- Makers can stop job emails through a separate signed link.

Claim results: `won`, `reserved`, `mine` (this maker already claimed it), `taken`, `cancelled`, `closed`, `missing` (invalid or expired).

## 3. Maker capabilities

A maker publishes its capabilities under a pseudonymous maker reference:

| Field | Description |
| --- | --- |
| `area`, `country` | City or postal area (never a street address) and country. |
| `printers` | List of the maker's printers, up to 18 selected models. |
| `printers[].kind` | Printing process, for example FDM or resin. |
| `printers[].build` | Build volume in millimetres, three values `[x, y, z]`, or unknown. |
| `printers[].materials` | Materials the printer supports, for example PLA, PETG, TPU, ASA, ABS, resin. |
| `materials` | Optional additional materials the maker offers. |
| `online` | Whether the maker is currently available for instant notifications. |
| `pickup` | Whether the maker offers local pickup. |

A maker fits a request if at least one of its printers can hold the part and supports the requested material. To check size, sort the part's three dimensions and compare them with the printer's sorted build dimensions, allowing any orientation. If the part size, the material or the printer's build volume is unknown, that unknown value does not exclude the maker. Makers who have not listed specific printers are not excluded by printer checks.

Makers may switch themselves online for **8 hours**, after which they are automatically offline. Instant notifications go only to online makers. Offline makers receive email.

## 4. Matching and widening search

Every stage only considers makers who meet the capability checks and have not opted out, already received the request, or reached their notification limits.

| Stage | When | Who is contacted |
| --- | --- | --- |
| 1. Postal prefix | Immediately | Online makers in the same postal prefix: the first two digits of a numeric postal code, or the letter area of a UK-style postcode, in the same country. |
| 2. Region | 2 minutes after start, if unclaimed | Online makers in the wider region: the first digit of a numeric postal code, or the first letter of a UK-style postcode area, in the same country. |
| 3. Country | 7 minutes after start, if unclaimed | The whole country: remaining online makers, plus offline makers by email. |

- Prefer a notification for an online maker; use email if that maker has no notification subscription.
- If a stage finds no eligible online maker, immediately email the nearest offline makers: same postal prefix first, then the wider region, then the same country.
- If the first stage finds no eligible maker in the postal prefix or the wider region, immediately contact makers anywhere in the same country: online makers first, or offline makers by email if none are online.
- Determine the country in this order: the country selected by the buyer, the country written in the postal area, inference from a five-digit US ZIP code, then the approximate country of the connection. A known country with an unrecognisable postal code starts a country-wide search.
- If the buyer changes postal area before submitting a draft, start a new first stage for the new area.
- Stop searching as soon as the request is claimed, closed or cancelled.

## 5. Price estimate

Prices are non-binding estimates in US dollars.

```text
grams per part = if the request gives a size L × W × H in mm: max(2, round(L × W × H / 1000 × 0.25 × 1.24))
                 else if the part category is known: category grams
                 else 20 g
total grams    = grams per part × quantity
hands-on hours = (15 min + 5 min × (quantity − 1)) / 60
machine hours  = total grams / 30 g per hour
cost           = total grams × material cost per gram + hands-on hours × $27/h + machine hours × $3/h + $2 fixed fee
low            = max($5, floor(cost × 0.85))
high           = max(low, ceil(cost × 1.25))
```

| Material | Cost per gram |
| --- | --- |
| Default | $0.03 |
| TPU | $0.04 |
| Resin | $0.06 |

Category weights: appliance knob 15 g, dishwasher rack wheel 8 g, drawer or shelf clip 6 g, battery cover 12 g, cable or hose clip 5 g, cable protector or charger cord saver 5 g, small gear or bracket 25 g, other parts 20 g. The material is taken from words in the request; otherwise the default cost applies.

Example: a 6 g drawer clip costs $0.18 material + $6.75 hands-on + $0.60 machine + $2 fixed fee = $9.53, shown as about **$8–12**.

## 6. Safety refusals

Photo, voice, typed search, web requests and agent requests are checked before matching or dispatch. Refused parts return no matches and are never offered to makers. The response explains the reason and suggests contacting the manufacturer or a qualified repairer.

| Category | Examples |
| --- | --- |
| `electrical` | Mains plugs, sockets, switches and wiring |
| `gas` | Gas valves, regulators, hoses and burners |
| `heat` | Heating elements and coils, parts exposed to high heat or flame |
| `vehicle` | Brakes, steering, seat belts and airbags |
| `aerospace` | Safety-critical aerospace, aviation or drone parts |
| `child` | Child restraints, cots and other child-safety items |
| `medical` | Medical devices and equipment |
| `climbing` | Climbing, lifting and load-bearing safety gear |
| `pressure` | Pressure vessels, valves and compressed-gas parts |
| `weapon` | Weapons, weapon parts and explosives |
| `food` | Parts in contact with hot food or drinks |

Each input field is checked separately. If an input is clearly not a broken household part, ask the user to describe the part instead of showing matches. If the top matches are close together or confidence is low, ask one multiple-choice clarifying question and re-rank from the answer.

## 7. MCP tools

**LIVE.** Endpoint: `https://emitrun.com/mcp`. It accepts JSON-RPC 2.0 over HTTP POST and requires no API key. Discovery: https://emitrun.com/.well-known/mcp.json. Live tools: `search_parts`, `get_estimate`, `search_printers`, `request_part`, `check_request_status`, `cancel_request`. Batches are not supported. Successful results are returned as JSON text and as `structuredContent`. Errors return `ok: false` and `error` with `isError: true`.

These tools search, estimate, request and report status. They do not dispatch production jobs.

### `search_parts` (read only)

Input:

| Field | Required | Description |
| --- | --- | --- |
| `q` | No | What is broken or needed, in plain words (up to 200 characters used). |

Output: `ok`, `query`, `count`, `matches`, `all_parts_url`, `hint`, `pilot`. Each match contains `slug`, `name`, `summary`, `page_url`, `what_to_send`, `model_search_url`, `models` (title, designer, licence, source, URL and whether commercial use is allowed) and `request_url`.

### `get_estimate` (read only)

Returns an illustrative USD estimate. The maker confirms the final price. Estimates are not binding quotes.

### `search_printers` (read only)

Lists or searches the public printer catalog (FDM and resin). This is catalog lookup, not live maker-capability discovery.

### `request_part`

Creates an unpaid, text-only request. File uploads are rejected.

| Field | Required | Description |
| --- | --- | --- |
| `part_description` | Yes | What part is broken or needed, 3–500 characters. |
| `area` | Yes | City or postal area only, no street address; up to 120 characters. |
| `model_number` | No | Brand and model number or part number, up to 120 characters. |
| `contact` | No | Email or handle for a reply, up to 160 characters. |
| `model_url` | No | HTTPS link to a public model page on a supported model site. |
| `measurements_mm` | No | Key measurements in mm, up to 120 characters. |
| `photo_description` | No | What the photo shows, up to 500 characters; no street addresses. |
| `quantity` | No | Integer from 1 to 10. |
| `needed_by` | No | Date or timing, up to 60 characters. |

Output: `ok`, `reference`, `message`, `status` (`received`), `status_url`, `next_steps`, `pilot`, and `model_license_note` when the chosen model's licence may not allow commercial use. Unsafe requests return code `unsafe_part`.

Limit: 5 agent requests per visitor per day and 500 per day overall.

### `check_request_status` (read only)

Input:

| Field | Required | Description |
| --- | --- | --- |
| `reference` | Yes | The reference returned when the request was sent. |

Output: `ok`, `reference`, `status` (one of the values in section 1), `updated_at`, `next_steps`, `pilot`. It returns no contact details and none of the request contents.

### `cancel_request`

Cancels an existing request by its reference so nearby makers are no longer asked to take it.

The `pilot` object in responses states that this is an invite-only unpaid pilot: `paid` and `order_placed` are both `false`.

## 8. Privacy principles

- Collect only what is needed: a city or postal area, not a street address. Do not ask for payment details or identity documents.
- Use pseudonymous references in protocol documents. Never put personal data in them.
- Remove location metadata from photos before analysis. Store a photo only if the user sends a request. Delete uploaded photos and files after 30 days.
- Discard voice recordings after transcription. Store a transcript only as part of a submitted request.
- Keep uploaded files private.
- Send makers only a rough area until they claim a submitted request.
- Protect buyer status pages and maker pages with signed links. Status pages show no contact details or area.
- Count unmatched searches and matching outcomes only as aggregated, short labels, and keep those counters for no longer than 12 months.
- Users can ask for their data to be deleted. Use only designs the user owns or is licensed to produce.

See the [Privacy Notice](https://emitrun.com/privacy) for the details of the current website.
