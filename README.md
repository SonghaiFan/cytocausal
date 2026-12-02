<h1 align="center">
  <a href="https://cytocausal.songhai.site/en/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/brand/lockup-dark.svg" />
      <img src=".github/brand/lockup-light.svg" width="340" alt="cytocausal" />
    </picture>
  </a>
</h1>

<p align="center"><b>TypeScript and React library monorepo for causal graph interfaces, built on Cytoscape.js.</b></p>

<p align="center">基于 Cytoscape.js 的因果图 TypeScript / React 库 Monorepo。</p>

<p align="center">
  <a href="https://cytocausal.songhai.site/en/">Docs / 文档</a> ·
  <a href="https://cytocausal-studio.songhai.site">Studio</a> ·
  <a href="https://github.com/SonghaiFan/cytocausal/issues">Issues</a>
</p>

![Perspectiva uses cytocausal to compare versions of a causal graph](apps/docs/public/images/perspectiva-compare.png)

cytocausal provides causal graph data models, Cytoscape.js rendering/transitions, and composable React workspace and editor components (`CausalWorkspace`, `CausalEditor`). For product overview, live showcase, and API guides, see the [bilingual documentation](https://cytocausal.songhai.site/en/). Standalone package tarballs are distributed via [GitHub Releases](https://github.com/SonghaiFan/cytocausal/releases) (not yet on npm).

cytocausal 提供因果图数据模型、Cytoscape.js 渲染与过渡层，以及可组合的 React 工作区与编辑器组件（`CausalWorkspace`、`CausalEditor`）。功能介绍、交互示例与 API 文档请访问[中英双语文档站](https://cytocausal.songhai.site/zh-cn/)。独立编译包目前通过 [GitHub Releases](https://github.com/SonghaiFan/cytocausal/releases) 以 tarball 形式分发（尚未发布至 npm）。

## Quick Start / 本地运行

Prerequisites: Node.js `>=22.18` and npm.

前置环境：Node.js `>=22.18` 与 npm。

```bash
git clone https://github.com/SonghaiFan/cytocausal.git
cd cytocausal
npm ci
npm run dev
```

Available local dev servers:

可用的本地开发服务器：

- `npm run dev` — Starter app at `http://localhost:3102` (edit `apps/starter/src/data.ts` and `/editor`)<br>`npm run dev`：Starter 应用，监听 `http://localhost:3102`（含 `/editor` 示例）
- `npm run dev:docs` — Bilingual Nextra docs & showcase at `http://localhost:3200/en/` or `/zh-cn/`<br>`npm run dev:docs`：双语文档站与示例，监听 `http://localhost:3200/en/` 或 `/zh-cn/`
- `npm run dev:studio` — Browser-local causal graph editor at `http://localhost:3103`<br>`npm run dev:studio`：浏览器本地因果图编辑器，监听 `http://localhost:3103`

No environment variables are required for local development. Deployment overrides (`NEXT_PUBLIC_STUDIO_URL`, `NEXT_PUBLIC_PERSPECTIVA_URL`, `NEXT_PUBLIC_EXPLORER_URL`, `NEXT_PUBLIC_DOCS_URL`) are documented in [`docs/deployment/README.md`](docs/deployment/README.md).

本地开发无需配置环境变量。部署时的链接覆盖变量（`NEXT_PUBLIC_STUDIO_URL`、`NEXT_PUBLIC_PERSPECTIVA_URL`、`NEXT_PUBLIC_EXPLORER_URL`、`NEXT_PUBLIC_DOCS_URL`）见 [`docs/deployment/README.md`](docs/deployment/README.md)。

## Architecture & Structure / 技术栈与目录结构

**Tech Stack / 技术栈**: TypeScript 5.9, React 19, Cytoscape.js 3.31, Next.js 16, Nextra 4, esbuild, npm workspaces, Playwright.

| Path / 路径 | Description / 说明 |
| --- | --- |
| [`packages/core/`](packages/core/) | `@cytocausal/core`: renderer-independent data model, provenance, validation, versions, and causal analysis (zero runtime deps)<br>`@cytocausal/core`：与渲染无关的数据模型、出处、校验、版本与因果分析（零运行时依赖） |
| [`packages/cytoscape/`](packages/cytoscape/) | `@cytocausal/cytoscape`: Cytoscape.js styles, layouts, animated transitions, and highlighting<br>`@cytocausal/cytoscape`：Cytoscape.js 因果样式、布局、过渡动画与高亮 |
| [`packages/react/`](packages/react/) | `@cytocausal/react`: `CausalWorkspace`, `CausalEditor`, composable UI panels, and interaction hooks<br>`@cytocausal/react`：`CausalWorkspace`、`CausalEditor`、可组合面板与交互 Hooks |
| [`apps/starter/`](apps/starter/) | Minimal Next.js host starter and `/editor` example (`:3102`)<br>最简 Next.js 宿主示例与 `/editor` 路由（`:3102`） |
| [`apps/studio/`](apps/studio/) | Browser-local causal graph authoring app (`:3103`)<br>浏览器本地因果图编辑应用（`:3103`） |
| [`apps/docs/`](apps/docs/) | Bilingual Nextra docs site and interactive showcase (`:3200`)<br>双语 Nextra 文档站与交互展示页（`:3200`） |
| [`scripts/release/`](scripts/release/) & [`tests/package-consumers/`](tests/package-consumers/) | Release tarball build/pack pipeline and consumer verification tests<br>发布 tarball 构建打包脚本与消费端集成测试 |

## Development & Testing / 开发与测试

| Command / 命令 | Purpose / 用途 |
| --- | --- |
| `npm test` | Run unit tests across all workspaces<br>运行所有工作区的单元测试 |
| `npm run typecheck` | Run TypeScript checks across all workspaces<br>运行所有工作区的类型检查 |
| `npm run check:content` | Validate bilingual docs content parity and tutorials<br>校验双语文档内容一致性与教程脚本 |
| `npm run build` | Build all apps and workspaces<br>构建所有应用与工作区 |
| `npm run test:e2e` | Run Playwright browser tests (run `npm run build` first; requires Chrome)<br>运行 Playwright 浏览器测试（需先构建并安装 Chrome） |
| `npm run release:verify` | Build, pack, and verify standalone `@cytocausal/*` release tarballs<br>构建、打包并校验独立 `@cytocausal/*` 发布包 |

## Contributing / 参与贡献

1. Fork this repository and create a branch from `main`; read [`CONTRIBUTING.md`](CONTRIBUTING.md) before opening a PR.<br>Fork 本仓库并从 `main` 切出分支；提交 PR 前请阅读 [`CONTRIBUTING.md`](CONTRIBUTING.md)。
2. Verify changes locally with `npm test`, `npm run typecheck`, `npm run check:content`, and `npm run build` (plus `npm run release:verify` for package changes).<br>本地运行 `npm test`、`npm run typecheck`、`npm run check:content` 与 `npm run build`（涉及包改动时再运行 `npm run release:verify`）。
3. Open a pull request summarizing the scope and test output.<br>提交 Pull Request，说明改动范围与校验结果。

## License / 许可证

Code and documentation are licensed under [MIT](LICENSE). Datasets and the logo are governed by separate terms in [`DATA.md`](DATA.md).

代码与文档采用 [MIT](LICENSE) 许可证。数据集与标志遵循单独条款，见 [`DATA.md`](DATA.md)。

---

<!-- series-footer:start -->

<p align="center">
<a href="https://github.com/SonghaiFan/narrative-graph"><picture data-monochrome="ttng"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/ttng-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/ttng.png" width="32" height="32" alt="ttng" title="ttng" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/cytocausal"><picture data-monochrome="cytocausal"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/cytocausal-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/cytocausal.png" width="32" height="32" alt="cytocausal" title="cytocausal" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/aethel"><picture data-monochrome="aethel"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/aethel-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/aethel.png" width="32" height="32" alt="Aethel" title="Aethel" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/visdelta"><picture data-monochrome="visdelta"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/visdelta-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/visdelta.png" width="32" height="32" alt="VisDelta" title="VisDelta" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/syuze"><picture data-monochrome="syuze"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/syuze-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/syuze.png" width="32" height="32" alt="syuze" title="syuze" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/news-metro"><picture data-monochrome="news-metro"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/news-metro-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/news-metro.png" width="32" height="32" alt="News Metro" title="News Metro" /></picture></a>
</p>

<p align="center"><a href="https://github.com/SonghaiFan/access">Access</a> · <a href="https://github.com/SonghaiFan/perspectiva">Perspectiva</a></p>

<p align="center"><sub>Frank series · Made by <a href="https://github.com/SonghaiFan">Songhai Fan</a></sub></p>

<!-- series-footer:end -->

<p align="right">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/brand/frank-signature-dark.svg" />
    <img src=".github/brand/frank-signature-light.svg" width="72" alt="Frank" />
  </picture>
</p>
