/**
 * zod half of validate_edl: parses an edl.json with the app's own schemas (read-only import):
 *   shared/src/edl.ts Edl, shared/src/ext/multicam.ts MulticamEdlExt (edl.ext.multicam), shared/src/ext/polish.ts PolishEdl (edl.ext.polish).
 * Run from the app dir: node_modules/.bin/tsx <kit>/_lib/validate_edl_zod.mts <edl.json>
 * Prints "ZOD OK" and exits 0, or prints every issue and exits 1.
 */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// <ROOT>/reel-specs/editor-kit/_lib/ -> <ROOT>/ai-video-editor/app (override: VEDIT_APP)
const APP = process.env.VEDIT_APP || resolve(dirname(fileURLToPath(import.meta.url)), "../../../ai-video-editor/app");
const { Edl } = await import(resolve(APP, "shared/src/edl.ts"));
const { MulticamEdlExt } = await import(resolve(APP, "shared/src/ext/multicam.ts"));
const { PolishEdl } = await import(resolve(APP, "shared/src/ext/polish.ts"));

const file = process.argv[2];
const data = JSON.parse(readFileSync(file, "utf8"));
const issues: string[] = [];
const check = (name: string, schema: any, value: unknown) => {
  const r = schema.safeParse(value);
  if (!r.success) for (const i of r.error.issues) issues.push(`${name}: ${i.path.join(".") || "(root)"}: ${i.message}`);
};
check("Edl", Edl, data);
if (data.ext?.multicam !== undefined) check("ext.multicam", MulticamEdlExt, data.ext.multicam);
if (data.ext?.polish !== undefined) check("ext.polish", PolishEdl, data.ext.polish);
if (issues.length) {
  console.log(issues.join("\n"));
  process.exit(1);
}
console.log("ZOD OK");
