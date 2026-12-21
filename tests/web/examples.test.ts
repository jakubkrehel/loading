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

test("switching cancels slow highlights and reuses loaded ones", async ({
  page,
}) => {
  const pending = await interceptNext(page, `${arc}/highlights/vue`);
  const requests: string[] = [];
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (path.includes("/highlights/") || path.includes("/markdown")) {
      requests.push(path);
    }
  });
  await page.goto(arc);
  expect(requests).toEqual([]);
  const example = page.getByRole("figure").first();
  const color = example.locator("code span[style]").first();
  await select(page, "Vue");
  const route = await pending.promise;
  await expect(example.locator("code")).toContainText("loading-dev/vue");
  const aborted = waitForAbort(page, route);
  await select(page, "Svelte");
  await route.continue();
  await aborted;
  await expect(color).toBeVisible();
  await expect(example.locator("code")).toContainText("loading-dev/svelte");
  await select(page, "React");
  await select(page, "Svelte");
  await expect(color).toBeVisible();
  expect(requests).toEqual([
    `${arc}/highlights/vue`,
    `${arc}/highlights/svelte`,
  ]);
});

for (const { label, offline } of [
  { label: "Astro", offline: false },
  { label: "Svelte", offline: true },
]) {
  test(`${label} stays copyable after a highlight failure and retries on reselection`, async ({
    page,
    request,
  }) => {
    const format = label.toLowerCase();
    const [code] = await examplesFrom(request, `${arc}/markdown/${format}`);
    await page.goto(arc);
    const pending = await interceptNext(page, `${arc}/highlights/${format}`);
    await select(page, label);
    const route = await pending.promise;
    await (offline ? route.abort() : route.fulfill({ status: 503 }));
    const example = page.getByRole("figure").first();
    await expect(example.locator("[data-line]")).toHaveText(code.split("\n"));
    expect(await copySnippet(page)).toBe(code);
    await select(page, "React");
    await select(page, label);
    await expect(example.locator("code span[style]").first()).toBeVisible();
  });
}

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
