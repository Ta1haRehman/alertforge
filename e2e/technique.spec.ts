import { test, expect } from "@playwright/test";

test("browse view lists techniques and can search", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "AlertForge" })).toBeVisible();

  // Kerberoasting is listed
  await expect(
    page.getByRole("button", { name: /Kerberoasting/ }),
  ).toBeVisible();

  // Searching by the artifact id narrows the list
  await page.getByPlaceholder(/Search by name/).fill("4769");
  await expect(
    page.getByRole("button", { name: /Kerberoasting/ }),
  ).toBeVisible();

  // A nonsense query shows the empty state
  await page.getByPlaceholder(/Search by name/).fill("zzzznotathing");
  await expect(page.getByText(/No techniques match/)).toBeVisible();
});

test("opening a technique shows the six-panel chain", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Kerberoasting/ }).click();

  // URL became the shareable hash route
  await expect(page).toHaveURL(/#\/t\/kerberoasting$/);

  // The title and all six panels render (match the headings precisely by role)
  await expect(
    page.getByRole("heading", { name: "Kerberoasting", level: 1 }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "The attack" })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "The trace it leaves" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "The detection" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "False positives" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "The fix" })).toBeVisible();

  // The annotated detection rule is present (phrase appears twice, so take the first)
  await expect(
    page.getByText(/Kerberoasting Activity Detection/).first(),
  ).toBeVisible();

  // The ATT&CK link points to MITRE
  const attack = page.getByRole("link", { name: /T1558\.003/ });
  await expect(attack).toHaveAttribute("href", /attack\.mitre\.org/);
});

test("deep-linking directly to a technique works", async ({ page }) => {
  await page.goto("/#/t/kerberoasting");
  await expect(
    page.getByRole("heading", { name: "Kerberoasting", level: 1 }),
  ).toBeVisible();
});

test("unknown technique slug shows a not-found message", async ({ page }) => {
  await page.goto("/#/t/does-not-exist");
  await expect(page.getByText(/No technique found/)).toBeVisible();
});
