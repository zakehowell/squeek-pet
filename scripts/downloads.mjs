// Count only published Windows installer downloads. No credentials or external dependencies.
const rows = [];
for (let page = 1; ; page++) {
  const response = await fetch(`https://api.github.com/repos/zakehowell/squeek-pet/releases?per_page=100&page=${page}`, {
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`GitHub releases unavailable (HTTP ${response.status})`);
  const releases = await response.json();
  for (const release of releases) {
    if (release.draft || release.prerelease) continue;
    const count = (suffix) => release.assets.filter((a) => a.name.toLowerCase().endsWith(suffix))
      .reduce((sum, a) => sum + a.download_count, 0);
    const exe = count("-setup.exe");
    const msi = count(".msi");
    rows.push({ version: release.tag_name, exe, msi, downloads: exe + msi });
  }
  if (releases.length < 100) break;
}
console.table(rows);
console.log(new Date().toISOString(), "Windows installer downloads", rows.reduce((sum, r) => sum + r.downloads, 0));
