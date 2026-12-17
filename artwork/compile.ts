import * as masks from "./masks.ts";

for (const [name, mask] of Object.entries(masks)) {
  process.stdout.write(`export const ${name} = ${JSON.stringify(mask)};\n`);
}
