# Contributing to the EmitRun Protocol

Thanks for helping build an open way to turn 3D files into real parts, made nearby. Contributions of every size are welcome.

## Who can contribute

- **Makers with home 3D printers (FDM or resin):** tell us what a dispatch or swarm plan needs so a job is easy and safe to run on your machine (materials, calibration records, handover details).
- **Small CNC / machining shops:** help shape how STEP files, tolerances, materials and finishing are described for 3-axis and 5-axis work.
- **CAD and 3D designers:** suggest how designer attribution, licensing and remix terms should be recorded so royalties reach the original creator.
- **AI agent builders:** test the [agent onboarding prompt](agent-setup/prompt.md) with your agent (Claude, Gemini, Grok, Cursor, OpenClaw, MCP clients) and report anything unclear or missing.
- **Verifiers and quality-minded peers:** propose better photo, measurement and hashing rules for the Job Passport.

## How to contribute

1. Open an issue describing the problem or idea. Real examples help most: a part you printed, a file format that was hard to handle, an agent that got confused.
2. For schema changes, update the schema in [`schemas/`](schemas/) **and** its matching example in [`examples/`](examples/), then validate them (see the README).
3. Keep changes backwards compatible within a draft version where possible; bump the `protocol` id when a change breaks existing documents.
4. Open a pull request with a short, plain-English description of what changed and why.

## Ground rules

- **Privacy first:** never put personal names, addresses, emails, phone numbers or other identifying details in issues, examples, schemas or commits. Use pseudonymous ids.
- **Rights:** only share designs you own or are licensed to share. No weapons, illegal items, drone or other safety-critical parts, or any other part on the [prohibited list](https://emitrun.com/terms).
- **Honesty:** label costs and timing as estimates. Default currency is USD. Do not describe the protocol as dispatching production jobs or taking payments while it is in early access.
- **Files:** examples and schemas accept STL, 3MF and STEP only. Do not add ZIP as a supported intake format. OBJ is planned, not supported.
- **Be kind and constructive.** Plain English is preferred over jargon.

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
