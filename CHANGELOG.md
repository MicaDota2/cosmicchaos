# 更新日志 / Changelog

本文件记录「迷乱奇境 / The Midway of Madness」攻略站的主要更新。

## 2026-12-19

### 新增 · 全站 GitHub 页面操作栏

- 全站 36 个页面（首页、全英雄索引、数据页、31 个英雄攻略页、2 篇报告页）在页脚上方新增「本页操作 · GitHub」操作栏。
- 每个页面提供 4 个直达链接：
  - **编辑**：`https://github.com/MicaDota2/cosmicchaos/edit/main/<当前页面路径>`
  - **历史**：`https://github.com/MicaDota2/cosmicchaos/commits/main/<当前页面路径>`
  - **源码**：`https://github.com/MicaDota2/cosmicchaos/blob/main/<当前页面路径>`
  - **删除**：`https://github.com/MicaDota2/cosmicchaos/delete/main/<当前页面路径>`
- 所有操作链接在新标签页打开，删除操作进入 GitHub 的删除确认页。
- 新增统一视觉样式：胶囊按钮、SVG 图标、金/蓝/灰/红四种语义配色、悬停上浮与阴影、移动端自动换行，打印时自动隐藏。

### 站点既有更新汇总

- **大肥鱼思考 · 全英雄 N5 攻略**：31 位英雄独立详细页，包含独立分析、NGA 交叉验证、全部可用纪念品评分排序、合法池校验装备、逐关保守预算采购表、技能/纪念品强化优先级与 N5 红线。
- **首页互动工具**：攻击力装备 × 物品基础属性强化 DPS 表，支持普通25%/罕见50%/稀有75%/传说100%/远古125%、同件强化增幅、近战/远程与其他来源攻击力切换。
- **光之守卫专页**：保守预算 32,500 金、大祭品弹性/T5 秘术师铠甲换槽、逐关采购与信标分支。
- **导航与来源**：全站顶部导航含「大肥鱼思考 · 全英雄攻略」「大炮DPS表」；页脚或顶部提供「返回社团主页 ↗」与数据来源声明。
- **目录结构**：光之守卫专页已整理至 `heroes/keeper_of_the_light.html`；所有页面内链均为相对路径，适配 GitHub Pages 项目子路径部署。

## 说明

- 数据版本：图鉴 Build `27487976`，dataRevision `2f655f39ba2e6c89b8854495`。
- 图鉴数据来源：<https://dota2.tydesc.com>。
- 社区经验参考：用户提供的两篇 NGA 全英雄 N5 攻略。
- 部署与域名说明见 [`GITHUB_PAGES.md`](GITHUB_PAGES.md)。
