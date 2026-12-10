import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const BREAKPOINTS = [
  { name: "xs-360", width: 360, height: 800 },
  { name: "sm-390", width: 390, height: 844 },
  { name: "md-768", width: 768, height: 1024 },
  { name: "xl-1440", width: 1440, height: 900 },
];

test.describe("Nurten Osmanova 3D Portfolio", () => {
  test("renders EN hero and switches cleanly to AZ", async ({ page }) => {
    await page.goto("/en");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    await page.getByRole("link", { name: "AZ", exact: true }).click();
    await expect(page).toHaveURL(/\/az/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("ContactSection Swipe-to-Email unlocks & resets without overflow on mobile and desktop", async ({
    page,
  }) => {
    for (const bp of [
      { width: 360, height: 800 },
      { width: 1440, height: 900 },
    ]) {
      await page.setViewportSize({ width: bp.width, height: bp.height });
      await page.goto("/en");

      const slider = page.getByRole("slider", { name: /Swipe right to unlock email/i });
      await slider.scrollIntoViewIfNeeded();
      await slider.focus();
      await page.keyboard.press("Enter");

      const emailLink = page.getByRole("link", { name: /nurtenosmanova242@gmail\.com/i });
      await expect(emailLink).toBeVisible();

      const resetBtn = page.getByRole("button", { name: /Lock again/i });
      await expect(resetBtn).toBeVisible();

      const emailBox = await emailLink.boundingBox();
      const resetBox = await resetBtn.boundingBox();
      expect(emailBox).not.toBeNull();
      expect(resetBox).not.toBeNull();
      if (emailBox && resetBox) {
        expect(resetBox.x + resetBox.width).toBeLessThanOrEqual(bp.width);
        expect(Math.abs(emailBox.y - resetBox.y)).toBeLessThan(12);
      }

      await resetBtn.click();
      await expect(slider).toBeVisible();
    }
  });

  for (const bp of BREAKPOINTS) {
    test(`has zero horizontal overflow at ${bp.name}`, async ({ page }) => {
      await page.setViewportSize({ width: bp.width, height: bp.height });
      await page.goto("/en");
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      expect(overflow).toBe(false);
    });
  }

  test("passes axe-core accessibility check on /en", async ({ page }) => {
    await page.goto("/en");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();
    const seriousOrCritical = results.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical",
    );
    expect(seriousOrCritical).toEqual([]);
  });
});
