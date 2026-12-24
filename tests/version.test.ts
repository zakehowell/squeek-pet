import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

const read = (path: string) => readFileSync(new URL("../" + path, import.meta.url), "utf8");

it("keeps app, installer, settings, developer packages and lock files on one version", () => {
  const { version } = JSON.parse(read("package.json"));
  for (const file of ["src-tauri/tauri.conf.json", "packages/sdk/package.json", "packages/mcp/package.json"]) {
    expect(JSON.parse(read(file)).version, file).toBe(version);
  }
  for (const file of ["package-lock.json", "packages/mcp/package-lock.json"]) {
    const lock = JSON.parse(read(file));
    expect(lock.version, file).toBe(version);
    expect(lock.packages[""].version, file).toBe(version);
  }
  for (const file of ["src-tauri/Cargo.toml", "src-tauri/Cargo.lock"]) {
    expect(read(file).replaceAll("\r\n", "\n")).toContain(`name = "squeek-pet"\nversion = "${version}"`);
  }
  expect(read("src/settings-page.ts")).toContain(`const VERSION = "${version}"`);
});
