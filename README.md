<h1 align="center">
  <a href="https://cytocausal.songhai.site/en/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/brand/lockup-dark.svg" />
      <img src=".github/brand/lockup-light.svg" width="340" alt="cytocausal" />
    </picture>
  </a>
</h1>

<p align="center"><b>A React library for causal graph interfaces, built on Cytoscape.js.</b></p>

<p align="center">基于 Cytoscape.js 的因果图 React 库。</p>

<p align="center">
  <a href="https://cytocausal.songhai.site/en/">Documentation</a> / <a href="https://cytocausal.songhai.site/zh-cn/">中文文档</a> ·
  <a href="https://cytocausal.songhai.site/en/showcase/">Showcase / 示例</a> ·
  <a href="https://cytocausal-studio.songhai.site">Studio</a> ·
  <a href="#get-started--开始使用">Get started / 开始使用</a>
</p>

![Perspectiva uses cytocausal to compare versions of a causal graph](apps/docs/public/images/perspectiva-compare.png)

Build React interfaces where people can explore causes and effects, trace the evidence behind a relationship, and compare how a model changes. Use the complete workspace or compose your own interface from its components.

用 React 构建让人探索原因与结果、追溯关系依据、比较模型变化的界面。可以直接使用完整的 Workspace，也可以用其中的组件组合出自己的界面。

## Built for causal graphs / 为因果图而设计

- **Trace evidence.** Keep sources and contributors attached to nodes and links. Inspect agreement and differences between people's models.<br>**追溯依据。** 保留节点和连线的出处与贡献者，查看多人模型中的共识与分歧。
- **Compare versions.** Follow nodes across renames, merges and splits using explicit correspondences, stable layouts and animated transitions.<br>**比较版本。** 用明确的节点对应关系、稳定的布局和动画过渡，跟随节点的改名、合并与拆分。
- **Explore cause and effect.** Navigate upstream and downstream, find directed paths, and inspect feedback loops, classified as reinforcing or balancing when polarity is known.<br>**探索原因与结果。** 沿上游和下游导航，查找有向路径，查看反馈回路；极性已知时区分增强回路与平衡回路。

cytocausal adds causal semantics, UX and APIs on top of Cytoscape.js. It uses the relationships supplied in your data; displaying and analysing a graph does not establish that those relationships are causal.

cytocausal 在 Cytoscape.js 之上提供因果语义、交互体验和 API。它使用你的数据中给出的关系；展示和分析一张图，并不能证明这些关系就是因果关系。

## From library to application / 从库到应用

There are two application paths:

有两条应用路径：

- **Your own project — available now.** Start with the React / Next.js starter, replace its data and compose the interface you need.<br>**你自己的项目：现在可用。** 从 React / Next.js starter 开始，换上自己的数据，组合出你需要的界面。
- **Online drawing — Studio.** Add nodes and directed links, edit labels and polarity, then explore the graph. Work is saved in your browser, with JSON import/export for backups. No account or cloud synchronisation.<br>**在线绘图：Studio。** 添加节点和有向连线，编辑名称和极性，然后探索这张图。作品保存在浏览器中，支持 JSON 导入导出作为备份。没有账号，也没有云同步。

Start with `@cytocausal/react`: use the complete workspace or compose components. Cytoscape.js supplies the graph engine; cytocausal supplies causal semantics, analysis and React interactions. Next.js is used by the starter and applications, rather than being the library’s required UI framework.

从 `@cytocausal/react` 开始：使用完整的 Workspace，或者组合组件。Cytoscape.js 提供图引擎；cytocausal 提供因果语义、分析和 React 交互。Next.js 用于 starter 和各个应用，并不是这个库必需的 UI 框架。

For authoring, use `CausalEditor`: edit rings, inline naming, cause/effect connections, polarity, and undo/redo with an `onChange` callback. Studio uses this same component and adds local saving and file operations. The minimal host example is at `apps/starter/src/components/EditorExample.tsx`; run the starter and open `/editor`. Import both `@cytocausal/react/styles.css` and `@cytocausal/react/editor.css`.

需要编辑时，使用 `CausalEditor`：编辑圆环、就地命名、原因/结果连接、极性，以及带 `onChange` 回调的撤销/重做。Studio 使用的就是这个组件，另外加上了本地保存和文件操作。最简的宿主示例在 `apps/starter/src/components/EditorExample.tsx`；运行 starter 后打开 `/editor`。需要同时引入 `@cytocausal/react/styles.css` 和 `@cytocausal/react/editor.css`。

The implementation is organised into three packages:

实现分为三个包：

| Package / 包 | Responsibility / 职责 |
| --- | --- |
| `@cytocausal/core` | Renderer-independent data model, provenance, validation, versions and causal analysis; no runtime dependencies<br>与渲染无关的数据模型、出处、校验、版本和因果分析；没有运行时依赖 |
| `@cytocausal/cytoscape` | Cytoscape.js integration: causal styles, layouts, transitions and highlighting<br>Cytoscape.js 集成：因果样式、布局、过渡和高亮 |
| `@cytocausal/react` | Complete `CausalWorkspace`, composable UI components and interaction hooks<br>完整的 `CausalWorkspace`、可组合的 UI 组件和交互 hooks |

## A complete workspace / 完整的 Workspace

Inside the starter, a dataset becomes an interactive interface:

在 starter 中，一个数据集就能变成可交互的界面：

```tsx
"use client";

import type { CausalDataset } from "@cytocausal/core";
import { CausalWorkspace } from "@cytocausal/react";
import "@cytocausal/react/styles.css";

export function App({ dataset }: { dataset: CausalDataset }) {
  return <CausalWorkspace dataset={dataset} title="My causal graph" />;
}
```

Use `CausalProvider`, `CausalGraph` and individual panels when you want to assemble your own layout. See the [component guide](apps/docs/src/content/en/components.md).

想自己组织布局时，使用 `CausalProvider`、`CausalGraph` 和各个面板。见[组件指南](apps/docs/src/content/zh-cn/components.md)。

## Get started / 开始使用

Use Node.js 22.18 or later. Compiled packages are available as versioned tarballs in [GitHub Releases](https://github.com/SonghaiFan/cytocausal/releases/tag/v0.1.0-alpha.1). They are not yet published on npm. The source workspaces remain private packages for local development.

需要 Node.js 22.18 或更新版本。编译好的包以带版本号的 tarball 形式发布在 [GitHub Releases](https://github.com/SonghaiFan/cytocausal/releases/tag/v0.1.0-alpha.1)，尚未发布到 npm。源码工作区仍然是用于本地开发的私有包。

```sh
git clone https://github.com/SonghaiFan/cytocausal.git
cd cytocausal
npm install
npm run dev
```

Open `http://localhost:3102`. Replace the fictional coffee shop model in `apps/starter/src/data.ts`, then customise `apps/starter/src/components/App.tsx`.

打开 `http://localhost:3102`。把 `apps/starter/src/data.ts` 中虚构的咖啡店模型换成你的数据，然后修改 `apps/starter/src/components/App.tsx`。

To browse the homepage, live showcase and bilingual guides:

浏览首页、交互示例和中英文指南：

```sh
npm run dev:docs
```

Open `http://localhost:3200/en/` or `http://localhost:3200/zh-cn/`.

打开 `http://localhost:3200/zh-cn/` 或 `http://localhost:3200/en/`。

## See it in use / 实际应用

| Application / 应用 | What it demonstrates / 展示了什么 | Repository and live app / 仓库与在线应用 |
| --- | --- | --- |
| [Perspectiva](apps/docs/src/content/en/case-perspectiva.mdx) ([中文](apps/docs/src/content/zh-cn/case-perspectiva.mdx)) | Comparing causal loop diagrams from participatory workshops, tracing terms and combining perspectives<br>比较参与式工作坊中的因果回路图，追溯术语，合并不同视角 | [Repo / 独立仓库](https://github.com/SonghaiFan/perspectiva) · [Live / 在线应用](https://perspectiva.songhai.site) |
| [ACCESS Explorer](apps/docs/src/content/en/case-explorer.mdx) ([中文](apps/docs/src/content/zh-cn/case-explorer.mdx)) | Searching an event network, reading source descriptions and exploring causes, effects and loops<br>搜索事件网络，阅读原始描述，探索原因、结果与回路 | [Repo / 独立仓库](https://github.com/SonghaiFan/access) · [Live / 在线应用](https://access.songhai.site) |

The [showcase](apps/docs/src/content/en/showcase.mdx) uses a small fictional dataset to demonstrate the workspace, styles, comparison and individual panels. Run the docs site to interact with it.

[Showcase](apps/docs/src/content/zh-cn/showcase.mdx) 用一个小型虚构数据集展示 Workspace、样式、比较和各个面板。运行文档站即可交互体验。

## Examples and API / 示例与 API

- [Bring your own data](apps/docs/src/content/en/import-data.mdx): parse, validate, render, attach evidence and compare versions.<br>[接入自己的数据](apps/docs/src/content/zh-cn/import-data.mdx)：解析、校验、渲染、附加依据和比较版本。
- [Independent examples](apps/docs/src/content/en/examples.md): complete runnable source for workspace, composition, comparison and analysis.<br>[独立示例](apps/docs/src/content/zh-cn/examples.md)：Workspace、组合、比较和分析的完整可运行源码。
- API reference: [Core](apps/docs/src/content/en/api-core.md) · [React](apps/docs/src/content/en/api-react.md) · [Cytoscape](apps/docs/src/content/en/api-cytoscape.md).<br>API 参考：[Core](apps/docs/src/content/zh-cn/api-core.md) · [React](apps/docs/src/content/zh-cn/api-react.md) · [Cytoscape](apps/docs/src/content/zh-cn/api-cytoscape.md)。
- [Visual identity](apps/docs/src/content/en/brand.md): the yellow causal sunburst and reusable brand assets.<br>[视觉识别](apps/docs/src/content/zh-cn/brand.md)：黄色的因果日晕标志和可复用的品牌素材。

## Development and status / 开发与状态

The library, starter and examples are under active development. Studio is an initial browser-local editor; versioned standalone packages are distributed through GitHub Releases. See [the project plan](docs/PLAN.md).

库、starter 和示例仍在积极开发中。Studio 是一个初版的浏览器本地编辑器；带版本号的独立包通过 GitHub Releases 分发。见[项目计划](docs/PLAN.md)。

| Command / 命令 | Purpose / 用途 |
| --- | --- |
| `npm test` | Unit tests / 单元测试 |
| `npm run typecheck` | Type checks / 类型检查 |
| `npm run check:content` | Documentation content checks / 文档内容检查 |
| `npm run build` | Build all apps / 构建所有应用 |
| `npm run test:e2e` | Browser tests after a build; requires Chrome / 构建后的浏览器测试；需要 Chrome |

For deployed apps, set `NEXT_PUBLIC_STUDIO_URL`, `NEXT_PUBLIC_PERSPECTIVA_URL` and `NEXT_PUBLIC_EXPLORER_URL` on the docs, and `NEXT_PUBLIC_DOCS_URL` on the apps. Case app links default to their public domains. See the [deployment guide](docs/deployment/README.md) for GitHub Pages and the three Vercel projects.

部署时，在文档站设置 `NEXT_PUBLIC_STUDIO_URL`、`NEXT_PUBLIC_PERSPECTIVA_URL` 和 `NEXT_PUBLIC_EXPLORER_URL`，在各个应用中设置 `NEXT_PUBLIC_DOCS_URL`。案例应用链接默认指向它们的公开域名。GitHub Pages 和三个 Vercel 项目的部署见[部署指南](docs/deployment/README.md)。

Contributions are welcome; see [CONTRIBUTING.md](CONTRIBUTING.md).

欢迎贡献，见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## License / 许可

Code and documentation use the [MIT license](LICENSE). Datasets and the logo have separate terms: see [DATA.md](DATA.md).

代码和文档采用 [MIT 许可](LICENSE)。数据集和标志另有条款，见 [DATA.md](DATA.md)。

---

<!-- series-footer:start -->

<p align="center">
<a href="https://github.com/SonghaiFan/narrative-graph"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/ttng.svg" width="32" height="32" alt="ttng" title="ttng" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/cytocausal"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/cytocausal.svg" width="32" height="32" alt="cytocausal" title="cytocausal" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/aethel"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/aethel.svg" width="32" height="32" alt="Aethel" title="Aethel" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/visdelta"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/visdelta.svg" width="32" height="32" alt="VisDelta" title="VisDelta" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/syuze"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/syuze.svg" width="32" height="32" alt="syuze" title="syuze" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/news-metro"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/news-metro.svg" width="32" height="32" alt="News Metro" title="News Metro" /></a>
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
