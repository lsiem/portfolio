import { expect, test } from "@playwright/test";

const ROUTES = [
  "/de",
  "/en",
  "/de/skills",
  "/en/skills",
  "/de/case-studies/vidama-mediathek",
  "/en/case-studies/vidama-mediathek",
  "/de/about",
  "/de/impressum",
  "/en/datenschutz",
];

for (const route of ROUTES) {
  test(`${route} renders without console errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));

    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    expect(errors).toEqual([]);
  });
}

test("root redirects to the German default", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/de$/);
});

test("unknown pages return 404", async ({ page }) => {
  const response = await page.goto("/de/gibt-es-nicht");
  expect(response?.status()).toBe(404);
});

test("withdrawn case studies stay gone", async ({ page }) => {
  for (const route of ["/de/case-studies/elia", "/en/case-studies/elia"]) {
    const response = await page.goto(route);
    expect(response?.status()).toBe(404);
  }
});

test("deep unknown URLs render the localized 404", async ({ page }) => {
  const response = await page.goto("/en/does/not/exist");
  expect(response?.status()).toBe(404);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("banner")).toBeVisible();
});

test("sub-pages carry a share image", async ({ page }) => {
  for (const route of ["/de", "/de/skills", "/en/case-studies/vidama-mediathek", "/de/impressum"]) {
    await page.goto(route);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      /\/(de|en)\/opengraph-image$/,
    );
  }
});

test("theme toggle updates and restores the browser chrome colour", async ({ page }) => {
  await page.goto("/de");
  const themeColor = page.locator('meta[name="theme-color"]');
  await expect(themeColor).toHaveAttribute("content", "#f2f5fa");
  await page.getByRole("button", { name: "Dunkles Design aktivieren" }).click();
  await expect(themeColor).toHaveAttribute("content", "#0e1730");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(themeColor).toHaveAttribute("content", "#0e1730");
});

test("locale switcher keeps the current page", async ({ page }) => {
  await page.goto("/de/skills");
  await page.getByRole("link", { name: "Switch to English" }).click();
  await expect(page).toHaveURL(/\/en\/skills$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("career dates follow the CV", async ({ page }) => {
  await page.goto("/de");
  const career = page.locator("#career");
  await expect(career).toContainText("Product Owner Agent Services");
  await expect(career).toContainText("04/2026 – heute");
  await expect(career).toContainText("01/2024 – 06/2024");
});

test("career shows the reference quote, not a reference PDF", async ({ page }) => {
  await page.goto("/de");
  const quote = page.locator("#career figure");
  await expect(quote).toContainText("stets uneingeschränkt unsere volle Anerkennung");
  await expect(quote.getByRole("link", { name: "Vollständiges Zeugnis auf Anfrage" })).toHaveAttribute("href", "#contact");
  // The CV is the only PDF the page may link to.
  await expect(page.locator('a[href$=".pdf"]:not([href*="-CV-"])')).toHaveCount(0);
});

test("skill matrix filters by search and level", async ({ page }) => {
  await page.goto("/de/skills");
  const search = page.getByRole("searchbox");
  await search.fill("spring");
  await expect(page.getByText("2 Einträge")).toBeVisible();
  await search.fill("kein-treffer");
  await expect(page.getByText("Keine Treffer.")).toBeVisible();
  await page.getByRole("button", { name: "Filter zurücksetzen" }).click();
  await page.getByRole("button", { name: "Kenntnisgrad 4 von 4" }).click();
  await expect(page.getByText("Go", { exact: true })).toHaveCount(0);
  await expect(page.getByText("Spring Boot", { exact: true })).toBeVisible();
});

for (const locale of ["de", "en"] as const) {
  test(`CV download is served and linked (${locale})`, async ({ page, request }) => {
    const path = `/cv/Lasse-Siemoneit-CV-${locale}.pdf`;
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("pdf");
    await page.goto(`/${locale}`);
    await expect(page.locator('a[href$=".pdf"]').first()).toHaveAttribute("href", path);
  });
}

test("projects come before the career and are grouped by place", async ({ page }) => {
  await page.goto("/en");
  await expect(page.locator("main section[id]").first()).toHaveAttribute("id", "projects");
  await expect(page.locator("#projects h3")).toHaveText([
    "In health-insurance IT",
    "In the shop",
    "In the sports hall",
    "On the web",
  ]);
  await expect(page.locator("#projects h4")).toHaveCount(8);
});

test("only the current role starts open and older ones expand", async ({ page }) => {
  await page.goto("/en");
  const rows = page.locator("#career details");
  await expect(rows).toHaveCount(5);
  await expect(page.locator("#career details[open]")).toHaveCount(1);
  await expect(rows.first()).toHaveAttribute("open", "");
  const cto = rows.filter({ hasText: "Chief Technology Officer" });
  await cto.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(cto.getByText("As the sole developer", { exact: false })).toBeVisible();
});

test.describe("phone", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("menu opens, closes on Escape and returns focus", async ({ page }) => {
    await page.goto("/en");
    const button = page.getByRole("button", { name: "Menu" });
    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("link", { name: "Career", exact: true })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(button).toBeFocused();
  });

  test("menu link jumps to the section and closes the menu", async ({ page }) => {
    await page.goto("/en");
    await page.getByRole("button", { name: "Menu" }).click();
    await page.getByRole("link", { name: "Career", exact: true }).click();
    await expect(page).toHaveURL(/\/en#career$/);
    await expect(page.locator("#mobile-menu")).toBeHidden();
    await expect(page.locator("#career-title")).toBeInViewport();
  });
});

test("no page scrolls sideways", async ({ page }) => {
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    for (const route of ["/de", "/de/skills", "/de/case-studies/vidama-mediathek", "/de/datenschutz"]) {
      await page.goto(route);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `${route} at ${width}px`).toBe(0);
      const board = page.locator(".led-board");
      if (await board.count()) {
        const clipped = await board.evaluate((node) => node.scrollWidth - node.clientWidth);
        expect(clipped, `board at ${width}px`).toBeLessThanOrEqual(0);
      }
    }
  }
});

test("pages request nothing from third parties", async ({ page, baseURL }) => {
  const foreign: string[] = [];
  page.on("request", (request) => {
    const url = request.url();
    if (!url.startsWith(baseURL!) && !/^(data|blob):/.test(url)) foreign.push(url);
  });
  await page.goto("/en", { waitUntil: "networkidle" });
  expect(foreign).toEqual([]);
});

test("reduced motion shows the finished board", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  await expect(page.locator(".led-words")).toHaveCSS("animation-name", "none");
});
