# Public project activity

Snapshot taken on 2026-12-24 before the 0.1.3 release. Download counts change over time. This page records the scope and limits of each source.

## Windows installer downloads

| GitHub release | Setup EXE | MSI | Total |
| --- | ---: | ---: | ---: |
| [v0.1.0](https://github.com/zakehowell/squeek-pet/releases/tag/v0.1.0) | 2 | 1 | 3 |
| [v0.1.1](https://github.com/zakehowell/squeek-pet/releases/tag/v0.1.1) | 6 | 1 | 7 |
| [v0.1.2](https://github.com/zakehowell/squeek-pet/releases/tag/v0.1.2) | 2 | 1 | 3 |
| **Total** | **10** | **3** | **13** |

These are asset downloads. Repeated downloads and automated checks can count. Installation, retention and unique users cannot be inferred. The [GitHub releases API](https://api.github.com/repos/zakehowell/squeek-pet/releases) supplies each asset's download_count. Recompute the current totals with `node scripts/downloads.mjs`. It excludes checksums, SDK archives and drafts.

## Public references and reuse

- [IMD web delivery, first version](https://explorer.imd.fun/jobs/6114720e-6e4b-4a5c-8efa-e7becc535ec5) published the site. The [second delivery](https://explorer.imd.fun/jobs/d567100a-a301-4e7e-84dc-05fcaa590f61) links a [source-backed web adaptation](https://github.com/identity-md-launches/launch-2838-deliver-source-backed-squeek-pet/pull/1) and [hosted preview](https://squeek-pet.imd.site/). This is an agent-assisted derivative with a separate deployment. Changes on main do not update it automatically.
- [Defi-discovery data snapshot](https://github.com/Nuel-code/Defi-discovery-/blob/7118515ccba2a6812ec8fa824556bcd3c3f71f76/data/runs/run_2026-11-01T15-01-30Z.json) indexed this repository on 2026-11-01. This is a discovery listing only.
- [Squeek Pet World](https://github.com/zakehowell/squeek-world/pull/1) moved game code to a separate repository under the same maintainer. It is a related project.
- [Automated review](https://github.com/zakehowell/squeek-pet/pull/2#discussion_r4442753444) flagged live-link hover behavior. The [follow-up](https://github.com/zakehowell/squeek-pet/pull/2#discussion_r4442753453) covered refreshing the link. These are engineering findings from a bot.

## Community and visitors

There is no verified, site-specific unique visitor count in this snapshot. The desktop app collects no usage analytics. The project website and the separately hosted IMD preview have different audiences. Aggregate traffic to the broader domain would include unrelated pages.

No independent end-user report or third-party SDK deployment has been verified for this snapshot. [Share a device check or integration](https://github.com/zakehowell/squeek-pet/issues/new?template=feedback.yml). Please include the version and whether the data was live, demo or recorded.
