import { expect, test } from "@playwright/test";

test("the two inline newsletter forms work on mobile and across navigation", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });

  // Exercise the cross-origin frame boundary without making CI depend on
  // MailerLite's availability or creating a subscriber.
  await page.route("https://preview.mailerlite.io/forms/2144562/**/share", (route) => {
    const flatland = route.request().url().includes("207008688759637945");
    const title = flatland ? "What if up didn’t exist?" : "New projects, straight from my workbench";
    return route.fulfill({
      contentType: "text/html; charset=utf-8",
      body: `<!doctype html><html lang="en"><title>Newsletter form</title><h1>${title}</h1>
        <form><label>Email <input type="email" required></label><button>Subscribe</button></form></html>`,
    });
  });
  const flatland = page.frameLocator('iframe[title="Flatland updates signup"]');
  const general = page.frameLocator('iframe[title="Rusty Roboz Labs newsletter signup"]');

  await page.goto("/projects/flatland");
  await expect(flatland.getByRole("textbox", { name: "Email" })).toBeVisible();
  await expect(page.getByRole("region", { name: "Flatland updates signup" }).getByRole("link")).toHaveCount(0);
  await page.evaluate(() => { document.documentElement.dataset.newsletterTest = "same-document"; });
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("link", { name: "Home", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-newsletter-test", "same-document");
  await expect(general.getByRole("textbox", { name: "Email" })).toBeVisible();
  await expect(page.getByRole("region", { name: "Rusty Roboz Labs newsletter signup" }).getByRole("link")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await page.goBack();
  await expect(flatland.getByRole("textbox", { name: "Email" })).toBeVisible();
});
