import { expect, test } from "@playwright/test";

test.describe("TS-OPS retired rice-site observatory", () => {
  test("TS-OPS-01 /ops is gone", async ({ request }) => {
    const response = await request.get("/ops", { maxRedirects: 0 });
    expect(response.status()).toBe(404);
    const login = await request.get("/ops/login", { maxRedirects: 0 });
    expect(login.status()).toBe(404);
    const summary = await request.get("/api/ops/summary", { maxRedirects: 0 });
    expect(summary.status()).toBe(404);
  });

  test("TS-OPS-02 robots still disallows leftover /ops", async ({ request }) => {
    const response = await request.get("/robots.txt");
    expect(response.ok()).toBeTruthy();
    const text = await response.text();
    expect(text).toMatch(/disallow:\s*\/ops/i);
  });

  test("TS-OPS-03 sitemap omits /ops", async ({ request }) => {
    const response = await request.get("/sitemap.xml");
    expect(response.ok()).toBeTruthy();
    const xml = await response.text();
    expect(xml).not.toMatch(/\/ops</);
  });
});
