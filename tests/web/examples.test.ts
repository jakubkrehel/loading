import {
  type APIRequestContext,
  expect,
  type Page,
  type Route,
  test,
} from "@playwright/test";
import { SPINNERS } from "loading-dev";

const arc = "/spinners/arc";

async function examplesFrom(request: APIRequestContext, path: string) {
  const markdown = await request.get(path);

  await expect(markdown).toBeOK();

  return Array.from(
    (await markdown.text()).matchAll(/^```\w+\n([\s\S]*?)\n```$/gm),
    (match) => match[1]
  );
}

async function select(page: Page, label: string) {
  const example = page.getByRole("figure").first();
  await example.getByText(label, { exact: true }).click();

  await expect(example.getByRole("radio", { name: label })).toBeChecked();
}

async function interceptNext(page: Page, path: string) {
  const pending = Promise.withResolvers<Route>();
  await page.route(path, pending.resolve, { times: 1 });
  return pending;
}

function waitForAbort(page: Page, route: Route) {
  return page.waitForEvent(
    "requestfailed",
    (request) => request === route.request()
  );
}

async function paste(page: Page) {
  await page.evaluate(() => {
    const field = document.createElement("textarea");
    field.setAttribute("aria-label", "Paste target");
    document.body.append(field);
  });
  const field = page.getByRole("textbox", { name: "Paste target" });
  await field.press("ControlOrMeta+v");

  await expect(field).not.toHaveValue("");

  return field.inputValue();
}

async function copySnippet(page: Page) {
  const button = page.getByRole("figure").first().getByRole("button");
  await button.click();

  await expect(button).toHaveAccessibleName("Copied");

  return paste(page);
}

async function copyPage(page: Page) {
  await page.getByRole("button", { name: "Copy page" }).click();
  await page.getByRole("menuitem", { name: "Copy to clipboard" }).click();
}

test.afterEach(async ({ page }) => {
  expect(await page.pageErrors()).toEqual([]);
});

test("switching formats updates every example to match the Markdown", async ({
  page,
  request,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(arc);
  const examples = page.getByRole("figure");
  const labels = ["Vue", "Astro", "Svelte", "React"];

  await expect(examples.first().getByRole("radio")).toHaveCount(labels.length);

  for (const label of labels) {
    const suffix = label === "React" ? "" : `/${label.toLowerCase()}`;
    const snippets = await examplesFrom(request, `${arc}/markdown${suffix}`);
    for (const snippet of snippets) {
      expect(snippet).toContain(`from "loading-dev${suffix}"`);
    }
    await select(page, label);

    await expect(
      examples.getByRole("radio", { checked: true, name: label })
    ).toHaveCount(snippets.length);
    await expect(examples.locator("code [data-line]")).toHaveText(
      snippets.flatMap((text) => text.split("\n"))
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth
      )
    ).toBe(true);
  }
});

test("the preview panel ends at the live snippet in every framework", async ({
  page,
}) => {
  await page.goto(arc);
  const panel = page.locator("div:has(> #preview)");
  for (const label of ["Svelte", "Vue", "Astro", "React"]) {
    await select(page, label);
    const gap = await panel.evaluate((element) => {
      const bottom = (node: Element) => node.getBoundingClientRect().bottom;
      const code = element.querySelector("pre");
      return code && bottom(element) - bottom(code);
    });

    expect(gap, label).toBe(0);
  }
});

test("long snippets wrap beside the sidebar", async ({ page }) => {
  await page.setViewportSize({ width: 800, height: 900 });
  await page.goto(arc);
  await select(page, "Svelte");
  await page.getByText("Flat", { exact: true }).first().click();
  await page.getByText("Stacked", { exact: true }).first().click();
  await page.getByRole("slider", { name: "Speed" }).press("ArrowLeft");
  const snippets = page.getByRole("figure").locator("pre");
  const firstLine = snippets.first().locator("[data-line]").first();

  expect(
    await firstLine.evaluate(
      (line) => getComputedStyle(line, "::before").content
    )
  ).toBe("counter(line)");
  expect(
    await snippets.evaluateAll((blocks) =>
      blocks.every((block) => block.scrollWidth <= block.clientWidth)
    )
  ).toBe(true);
});

test("copy feedback resets when the displayed snippet changes", async ({
  page,
}) => {
  await page.goto(arc);
  const button = page.getByRole("figure").first().getByRole("button");
  await select(page, "Svelte");
  await button.click();

  await expect(button).toHaveAccessibleName("Copied");

  await select(page, "Vue");

  expect(await button.getAttribute("aria-label")).toBe("Copy to clipboard");
  expect(await copySnippet(page)).toContain('"loading-dev/vue"');

  await page.getByText("Flat", { exact: true }).first().click();

  expect(await button.getAttribute("aria-label")).toBe("Copy to clipboard");
});

test("customized examples stay highlighted and copyable offline", async ({
  context,
  page,
}) => {
  await page.goto(arc);
  await page.getByText("Flat", { exact: true }).first().click();
  await page.getByText("Stacked", { exact: true }).first().click();
  await context.setOffline(true);

  const example = page.getByRole("figure").first();
  const line = example.locator("[data-line]").filter({ hasText: "flat" });
  for (const label of ["React", "Svelte", "Astro", "Vue"]) {
    await select(page, label);

    await expect(line).toContainText('easing="stacked"');

    for (const token of ["Arc", '"flat"', "48"]) {
      await expect(line.getByText(token, { exact: true })).toBeVisible();
    }
    const colors = await line.evaluate((node) =>
      Array.from(
        node.querySelectorAll("span"),
        (part) => getComputedStyle(part).color
      )
    );

    expect(new Set(colors).size, label).toBeGreaterThanOrEqual(3);

    const rule = page
      .locator("[data-line]")
      .filter({ hasText: ".loading-muted" });
    const value =
      label === "React" ? '".loading-muted { opacity: 0.4; }"' : "0.4";

    await expect(rule.getByText(value, { exact: true })).toBeVisible();
  }

  const lines = await example.locator("[data-line]").allTextContents();

  expect(await copySnippet(page)).toBe(
    lines.map((text) => text.trimEnd()).join("\n")
  );
});

test("Markdown copy reports failure and waits for a successful retry", async ({
  page,
  request,
}) => {
  const path = `${arc}/markdown/astro`;
  await page.goto(arc);
  await select(page, "Astro");
  await page.route(path, (route) => route.fulfill({ status: 503 }), {
    times: 1,
  });
  await copyPage(page);
  const announcement = page.getByRole("status");

  await expect(announcement.filter({ hasText: "Unable to copy" })).toHaveCount(
    1
  );

  const pending = await interceptNext(page, path);
  await copyPage(page);
  const route = await pending.promise;
  const copied = announcement.filter({ hasText: "Page copied as Markdown" });

  await expect(copied).toHaveCount(0);

  await route.continue();

  await expect(copied).toHaveCount(1);

  const markdown = await request.get(path);

  await expect(markdown).toBeOK();
  expect(await paste(page)).toBe(await markdown.text());
});

test("denied clipboard permission cancels pending Markdown", async ({
  browserName,
  context,
  page,
}) => {
  test.skip(
    browserName !== "chromium",
    "Only Chromium enforces the clipboard-write override"
  );
  await context.clearPermissions();
  await context.grantPermissions([]);
  await page.goto(arc);
  const path = `${arc}/markdown`;
  const aborted = page.waitForEvent(
    "requestfailed",
    (request) => new URL(request.url()).pathname === path
  );
  const pending = await interceptNext(page, path);
  await copyPage(page);

  await expect(
    page.getByRole("status").filter({ hasText: "Unable to copy" })
  ).toHaveCount(1);

  const route = await pending.promise;
  await route.continue();
  await aborted;
});

test("copying a snippet cancels a pending page copy", async ({
  page,
  request,
}) => {
  const path = `${arc}/markdown/vue`;
  const [snippet] = await examplesFrom(request, path);
  await page.goto(arc);
  await select(page, "Vue");
  const pending = await interceptNext(page, path);
  await copyPage(page);
  const route = await pending.promise;
  const aborted = waitForAbort(page, route);
  const button = page.getByRole("figure").first().getByRole("button");
  await button.click();
  await route.continue();
  await aborted;

  await expect(button).toHaveAccessibleName("Copied");
  expect(await paste(page)).toBe(snippet);
  await expect(
    page.getByRole("status").filter({
      hasText: /Unable to copy|Page copied as Markdown/,
    })
  ).toHaveCount(0);
});

test("changing framework cancels Markdown and resets page feedback", async ({
  page,
  request,
}) => {
  await page.goto(arc);
  await select(page, "Vue");
  const pending = await interceptNext(page, `${arc}/markdown/vue`);
  await copyPage(page);
  const route = await pending.promise;
  const aborted = waitForAbort(page, route);
  await select(page, "Svelte");
  await copyPage(page);
  await route.continue();
  await aborted;
  const copied = page
    .getByRole("status")
    .filter({ hasText: "Page copied as Markdown" });

  await expect(copied).toHaveCount(1);

  const markdown = await request.get(`${arc}/markdown/svelte`);

  expect(await paste(page)).toBe(await markdown.text());

  await select(page, "Astro");

  expect(await copied.count()).toBe(0);
  await expect(page.getByRole("button", { name: "Copy page" })).toBeVisible();
});

test("customized examples keep the selected framework import", async ({
  page,
}) => {
  await page.goto(arc);
  await select(page, "Vue");
  await page.getByText("Flat", { exact: true }).first().click();
  await page.getByText("Stacked", { exact: true }).first().click();
  const snippet = await copySnippet(page);

  expect(snippet).toContain('import { Arc } from "loading-dev/vue"');
  expect(snippet).toContain('<Arc cap="flat" easing="stacked" :size="48" />');
});

test("standalone exports are unavailable", async ({ request }) => {
  for (const path of ["markdown", "highlights"]) {
    const response = await request.get(`${arc}/${path}/html`);

    expect(response.status()).toBe(404);
  }
});

test("every spinner in the gallery honors reduced motion", async ({ page }) => {
  await page.goto("/");
  const spinners = page.locator(
    'main section a span[class^="ld2-"][aria-hidden="true"]'
  );
  const animated = () =>
    spinners.evaluateAll((nodes) =>
      nodes
        .filter((node) =>
          node
            .getAnimations({ subtree: true })
            .some(
              (animation) =>
                animation instanceof CSSAnimation &&
                animation.playState === "running"
            )
        )
        .map((node) => node.className)
        .toSorted()
    );

  await expect.poll(animated).toEqual(
    Object.keys(SPINNERS)
      .map((slug) => `ld2-${slug}`)
      .toSorted()
  );

  await page.emulateMedia({ reducedMotion: "reduce" });

  await expect.poll(animated).toEqual([]);
});
