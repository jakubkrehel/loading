import * as masks from "./masks.ts";

for (const [name, mask] of Object.entries(masks)) {
  const data = Buffer.from(JSON.stringify(mask)).toString("base64");
  process.stdout.write(
    `export { default as ${name} } from "data:application/json;base64,${data}";\n`
  );
}
