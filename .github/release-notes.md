## Squeek Pet 0.1.3

- The browser preview now works on subpaths. Its labels follow language changes, text stays readable in dark mode, and the demo remains marked during simulated outages.
- Live polling respects server retry delays across Wake and source changes. A response left over from an earlier session no longer reaches the new one.
- The live link stays visible while you move onto it and refreshes during long hovers.
- Developers can use the [TypeScript SDK](https://github.com/zakehowell/squeek-pet/tree/v0.1.3/packages/sdk), [stdio MCP server](https://github.com/zakehowell/squeek-pet/tree/v0.1.3/packages/mcp) and [two examples](https://github.com/zakehowell/squeek-pet/tree/v0.1.3/examples). The SDK archive includes JavaScript and type declarations. The server and examples are in the source archive.

For x64 Windows 10 or 11, download one installer (the setup EXE or MSI). The installers are unsigned. Verify the asset against SHA256SUMS.txt and check its build with `gh attestation verify <file> --repo zakehowell/squeek-pet`. If system policy blocks installation, use the browser demo or build from source. Live readings require the upstream status API. The bundled recording is for offline checks.

## 中文说明

修复了网页子目录部署、深色模式文字、语言切换、演示标识和直播按钮问题。唤醒和切换模式时会遵守接口要求的等待时间，旧请求不会写入新的会话。新增只读 SDK、MCP 服务和两个开发示例。

Windows 10/11 64 位用户在 EXE 和 MSI 中任选一个。安装包未做代码签名，请先核对校验值和构建来源。SDK 压缩包包含 JavaScript 和类型声明，MCP 服务及示例包含在源码里。实时数据依赖上游接口，离线样本只用于测试。
