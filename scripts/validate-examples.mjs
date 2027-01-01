#!/usr/bin/env node
/**
 * Validate every protocol example against its JSON Schema (draft 2020-12).
 * MIT-licensed: uses ajv and ajv-formats.
 */
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const pairs = [
  ["schemas/job-dispatch.schema.json", "examples/desk-cable-kit-dispatch.json"],
  ["schemas/job-dispatch-v0.1-draft.schema.json", "examples/desk-cable-comb-dispatch-v0.1.json"],
  ["schemas/swarm-split.schema.json", "examples/desk-cable-kit-swarm-plan.json"],
  ["schemas/quorum-attestation.schema.json", "examples/quorum-passport.json"],
  ["schemas/royalty-split.schema.json", "examples/royalty-settlement.json"],
  ["schemas/maker-capabilities.schema.json", "examples/maker-capabilities.example.json"],
  ["schemas/part-passport.schema.json", "examples/part-passport.example.json"],
];

const exampleFiles = readdirSync(join(root, "examples"))
  .filter((name) => name.endsWith(".json"))
  .sort();
const mappedExamples = new Set(pairs.map(([, example]) => example.replace("examples/", "")));

const unmapped = exampleFiles.filter((name) => !mappedExamples.has(name));
if (unmapped.length > 0) {
  console.error("Examples without a schema mapping:", unmapped.join(", "));
  process.exit(1);
}

const missing = [...mappedExamples].filter((name) => !exampleFiles.includes(name));
if (missing.length > 0) {
  console.error("Mapped examples missing from examples/:", missing.join(", "));
  process.exit(1);
}

const ajv = new Ajv2020({ allErrors: true, strict: true });
addFormats(ajv);

let failed = false;
for (const [schemaPath, examplePath] of pairs) {
  const schema = JSON.parse(readFileSync(join(root, schemaPath), "utf8"));
  const example = JSON.parse(readFileSync(join(root, examplePath), "utf8"));
  const validate = ajv.compile(schema);
  if (!validate(example)) {
    failed = true;
    console.error(`FAIL ${examplePath}`);
    console.error(validate.errors);
  } else {
    console.log(`ok ${examplePath}`);
  }
}

if (failed) {
  process.exit(1);
}
