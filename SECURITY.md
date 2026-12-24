# Security and privacy

## Reporting a concern

Use [GitHub private vulnerability reporting](https://github.com/zakehowell/squeek-pet/security/advisories/new) if available. If the option is unavailable, open a [contact request](https://github.com/zakehowell/squeek-pet/issues/new) asking the maintainer for a private channel. Keep technical details out of the public request.

In private, include the affected version or commit, OS and runtime, impact, and the smallest safe reproduction. Remove secrets, personal data and unrelated logs. Never send wallet seed phrases, authentication tokens or private keys. Distinguish a problem in this repository from one in a third-party service.

## Scope and verification

- Identify whether the report concerns the desktop app, browser preview, SDK or local MCP process. Include whether it reproduces on the latest release or main if known.
- The app and server only read public data. Check the data source, timestamps and freshness. An outage should remain visible. The World link opens a separate project with its own permissions and testnet features.
- Download from [GitHub Releases](https://github.com/zakehowell/squeek-pet/releases). Compare the exact filename and SHA-256 digest with SHA256SUMS.txt, and verify the build provenance with `gh attestation verify <file> --repo zakehowell/squeek-pet`. A build attestation does not provide an OS code signature. Stop if verification fails.
- For MCP, launch the local server with the documented absolute path. It has no need for wallet access, cloud credentials, or a public listening port.

## 中文

如已启用 GitHub 私密漏洞报告，请使用上方私密链接。若入口不可用，请在公开 Issue 中只请求私下联系方式，不要公开技术细节、令牌、助记词或个人数据。请在私下说明受影响的版本、操作系统、使用模式、影响及最小复现步骤。安装前请核对文件摘要和构建来源。
