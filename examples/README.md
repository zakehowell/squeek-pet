# Developer examples · 开发示例

Run from the repository root with Node 22.12+. 在仓库根目录执行，先安装依赖并编译 SDK。

```sh
npm ci
npm run build:sdk
node examples/status.mjs --fixture
npm ci --prefix packages/mcp
node examples/agent.mjs --fixture
```

The first example reads the [SDK](../packages/sdk/README.md) directly. The second starts a local [MCP server](../packages/mcp/README.md), negotiates a session, calls squeek_status and closes the process. Both print the same recorded idle reading and confirmed height 4135. Remove `--fixture` for live requests. A failure exits with a nonzero code.

第一个示例直接使用 SDK，第二个通过 MCP 客户端启动本地服务、调用工具并关闭连接。默认示例使用 2026 年 10 月 30 日的历史样本，已确认区块高度为 4135。删除命令中的 `--fixture` 才会联网读取。请检查来源和时间，接口失败或数据缺失时不要推断转速为零。
