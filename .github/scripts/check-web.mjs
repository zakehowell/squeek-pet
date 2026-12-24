// Serve the production output at a non-root path, as on a path-based IPFS gateway.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { preview } from "vite";

const base = "/ipfs/test-site/";
const server = await preview({ base, preview: { host: "127.0.0.1", port: 4173, strictPort: true } });
let browser;
try {
  browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" });
  const context = await browser.newContext({ locale: "en-US", colorScheme: "dark" });
  context.setDefaultTimeout(7000);
  const unexpected = [];
  const origin = "http://127.0.0.1:4173";
  await context.route("**/*", (route) => {
    const url = route.request().url();
    if (url.startsWith(origin + base)) return route.continue();
    unexpected.push(url);
    return route.abort();
  });
  context.on("page", (tab) => tab.on("pageerror", (error) => unexpected.push(error.message)));
  const page = await context.newPage();
  await page.goto(origin + base + "?demo=1&lang=en");
  await page.getByText("DEMO", { exact: true }).first().waitFor();
  const pat = page.getByRole("button", { name: "Pat (P)" });
  await pat.click();
  assert.ok(await page.evaluate(() => window.__squeekPet.input.patAt > 0));
  for (const selector of [".web-head h1", ".web-head p", ".play-dock__hint", ".play-dock__button"]) {
    const color = await page.locator(selector).first().evaluate((node) => getComputedStyle(node).color);
    const channels = color.match(/\d+/g).slice(0, 3).map((v) => Number(v) / 255);
    const [r, g, b] = channels.map((c) => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    assert.ok(0.2126 * r + 0.7152 * g + 0.0722 * b < 0.15, selector + " must stay dark on the cream background");
  }
  await page.evaluate(() => window.__squeekPet.panel(true));
  const popup = page.waitForEvent("popup");
  await page.getByRole("button", { name: "Settings", exact: true }).click();
  const settings = await popup;
  await settings.getByRole("radio", { name: "中文" }).click();
  assert.equal(new URL(settings.url()).pathname, base + "settings.html");
  await page.getByRole("group", { name: "和 Squeektoshi 互动" }).waitFor();
  for (const text of ["摸摸 (P)", "喂豆 (F)", "叫醒 (W)"]) {
    const button = page.getByRole("button", { name: text });
    assert.equal(await button.getAttribute("title"), text);
    assert.ok((await button.innerText()).includes(text.split(" ")[0]));
  }
  assert.match(await page.locator(".web-head p").innerText(), /跑轮/);
  assert.match(await page.locator(".play-dock__hint").innerText(), /动画/);
  await settings.evaluate(() => localStorage.setItem("other-app", '{"language":"en","demo":false}'));
  await page.locator(".pet-tag").filter({ hasText: "演示" }).waitFor();
  assert.equal(await page.locator("html").getAttribute("lang"), "zh-CN");
  assert.deepEqual(unexpected, []);
  console.log("Passed nested hosting, demo isolation, dark contrast, interaction and settings checks.");
} finally {
  await browser?.close();
  await server.close();
}
