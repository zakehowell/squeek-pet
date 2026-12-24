# Changelog

## 0.1.3 · 2026-12-24

- Open settings and load assets from nested web paths. Update visible controls, keyboard hints and accessible names when the language changes. Keep dark text on the browser's light controls in either system theme.
- Preserve the demo label during simulated outages. Ignore unrelated browser storage updates and keep late responses out of a new polling session.
- Honor server retry delays after Wake and demo toggles. Keep the X stream link visible when the pointer enters it and recheck its descriptor during long hovers.
- Add a [read-only SDK](packages/sdk), a [local MCP server](packages/mcp), [runnable examples](examples) and a [public usage record](docs/usage.md).
- Check the production site in Chromium, negotiate a real MCP stdio session with recorded data, and check versions across the desktop app and developer packages.

## [0.1.2](https://github.com/zakehowell/squeek-pet/releases/tag/v0.1.2) · 2026-11-03

Fixed a blank settings window and a frozen pet on Windows. [Fix and reproduction](https://github.com/zakehowell/squeek-pet/pull/4)

## [0.1.1](https://github.com/zakehowell/squeek-pet/releases/tag/v0.1.1) · 2026-11-02

Added the live stream shortcut for fresh hardware activity. [Implementation](https://github.com/zakehowell/squeek-pet/pull/2)

## [0.1.0](https://github.com/zakehowell/squeek-pet/releases/tag/v0.1.0) · 2026-11-02

First public Windows installers with build provenance. [Windows packaging](https://github.com/zakehowell/squeek-pet/pull/1)
