import { chromium, expect, test } from "@playwright/test";
import lighthouse from "lighthouse";

test("@performance Lighthouse home page", async ({ baseURL }, testInfo) => {
  test.setTimeout(90_000);
  const port = 9223;
  const browser = await chromium.launch({
    args: [`--remote-debugging-port=${port}`],
  });
  try {
    const result = await lighthouse(baseURL, {
      port,
      output: "html",
      onlyCategories: ["performance"],
      logLevel: "error",
    });
    await testInfo.attach("lighthouse.html", {
      body: result.report,
      contentType: "text/html",
    });
    expect(result.lhr.categories.performance.score).toBeGreaterThanOrEqual(
      0.85,
    );
  } finally {
    await browser.close();
  }
});
