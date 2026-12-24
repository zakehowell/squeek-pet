# Contributing to Squeek Pet

Bug reports, translations, device checks and small fixes are welcome in English or Chinese. Use the [issue forms](https://github.com/zakehowell/squeek-pet/issues/new/choose) or open a focused pull request. For sensitive reports see [SECURITY.md](SECURITY.md).

## Run the project

Use Node.js 22.12 or newer. From a checkout of this repository run `npm ci`, then `npm run dev`. Open [the local demo](http://127.0.0.1:1420/?demo=1) to exercise a complete 60-second cycle without a live connection. Remove the query to use saved preferences. The [desktop setup](README.md#install-from-source) additionally requires Rust and Tauri's system dependencies.

| Change | Useful checks |
| --- | --- |
| App or data parser | `npm test` and `npm run build` |
| Browser controls | Build first, then run `npm run test:web` with Chrome installed, or set CHROME_PATH to a Chromium executable |
| SDK or agent | `npm ci --prefix packages/mcp` and `npm run test:tools` |
| Desktop shell | `npm run desktop` and the Windows install and settings check in Actions |

For UI changes try both languages, dark and light OS settings and a small screen. For polling changes simulate a slow reply, a rate limit and switching into and out of demo mode. Include a regression test that fails on the old behavior when possible.

## Review checklist

- Describe the observed behavior and give reproducible steps. List what you tested and any platforms you could not check.
- Keep hardware, replay, simulated and historical readings distinguishable. Missing measurements are unknown. Use the settled anchor for confirmed heights.
- Preserve the read-only design. Keep account data, keys and local configuration out of commits and screenshots.
- Update English and Chinese UI strings together. Document user-facing changes in the changelog.

## 中文

欢迎用中文反馈问题或提交改动。请提供系统版本、桌宠版本、演示或实时模式、复现步骤、预期和实际结果。请先隐去截图中的个人信息。涉及安全的问题请使用[私下报告流程](SECURITY.md)。提交代码前请运行上表中对应的检查，并说明尚未验证的平台。
