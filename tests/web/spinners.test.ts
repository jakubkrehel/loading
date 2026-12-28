import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { SPINNERS } from "loading-dev";

const FRAMEWORKS = [
  { path: "", source: 'from "loading-dev"' },
  { path: "/vue", source: 'from "loading-dev/vue"' },
  { path: "/astro", source: 'from "loading-dev/astro"' },
  { path: "/svelte", source: 'from "loading-dev/svelte"' },
] as const;

test("every spinner has a showcase page, markdown, and framework export", async ({
  browserName,
  request,
}) => {
  test.skip(
    browserName !== "chromium",
    "Route completeness does not depend on the browser"
  );

  const sitemap = await request.get("/sitemap.xml");
  const llms = await request.get("/llms.txt");

  await expect(sitemap).toBeOK();
  await expect(llms).toBeOK();

  const sitemapText = await sitemap.text();
  const llmsText = await llms.text();

  for (const [slug, Spinner] of Object.entries(SPINNERS)) {
    const href = `/spinners/${slug}`;
    const page = await request.get(href);

    await expect(page, href).toBeOK();

    const html = await page.text();

    expect(html).toContain(`ld2-${slug}`);
    expect(html).toContain(Spinner.name);
    expect(sitemapText).toContain(href);
    expect(llmsText).toContain(`${href}/markdown`);
    expect(llmsText).toContain(Spinner.name);

    for (const { path, source } of FRAMEWORKS) {
      const markdownHref = `${href}/markdown${path}`;
      const markdown = await request.get(markdownHref);

      await expect(markdown, markdownHref).toBeOK();

      const text = await markdown.text();

      expect(text.startsWith("# ")).toBe(true);
      expect(text).toContain(source);
      expect(text).toContain(Spinner.name);
    }
  }

  const missing = await request.get("/spinners/not-a-spinner");

  expect(missing.status()).toBe(404);

  for (const framework of ["astro", "svelte", "vue"] as const) {
    const registry = await readFile(`dist/${framework}/index.ts`, "utf8");

    for (const [slug, Spinner] of Object.entries(SPINNERS)) {
      expect(registry).toContain(`"${slug}": ${Spinner.name}`);
      await expect(
        readFile(`dist/${framework}/${Spinner.name}.${framework}`, "utf8")
      ).resolves.toContain(`ld2-${slug}`);
    }
  }
});
