# 迷乱奇境 · 本地攻略与数据库

本目录是 `https://dota2.tydesc.com/`（迷乱奇境强化图鉴）的本地离线副本与后续攻略工作区。

- **数据版本**：客户端 Build `27487976`，dataRevision `2f655f39ba2e6c89b8854495`
- **原始页面**：`raw/source-page.html`（单文件内嵌 JSON，SHA-256 见 `raw/source-meta.json`）
- **全英雄攻略站**：`heroes.html`（31位英雄完整详细页；每页含：独立分析→NGA交叉验证、全部可用纪念品评分排序、合法池校验装备、逐关保守预算采购表、技能/纪念品强化优先级、N5红线。单英雄JSON在 `data/normalized/hero-guides/`）
- **光之守卫专页**：`heroes/keeper_of_the_light.html`（保守预算32,500金；T1-T4=原力鞋/玲珑心/法术棱镜/欺诈师斗篷，第5格按队友是否出大祭品在T5秘术师铠甲与瑞斯图尔之间切换）
  - 首页：`index.html`；数据浏览：`data.html`
  - 可编辑文本稿：`guides/keeper-of-the-light-n5.md`
  - 社区攻略评估：`guides/nga-guide-review.md`（原文：`raw/nga-guide.txt`）
- **首页互动计算器**：`index.html#attack-dps`「攻击力装备 × 物品基础属性强化 DPS表」——可切换普通25%/罕见50%/稀有75%/传说100%/远古125%、同件强化增幅、近战/远程、其他攻击力；含大炮暴击与金箍棒穿刺的缩放计算。数据：`data/normalized/attack-damage-augment-table.json`、`data/tables/attack-damage-items.csv`、`data/tables/attack-damage-dps-quality.csv`。
- **静态站使用**：直接双击 `index.html` 即可在浏览器打开；也可在本目录执行任意静态服务器。页面无外部依赖、无跟踪脚本。

## 目录结构

```text
midway-codex/
├─ index.html                      # 静态站首页
├─ data.html                       # 数据目录 + 全31英雄池搜索浏览器
├─ assets/
│  ├─ style.css                    # 共享样式（响应式/打印友好）
│  └─ app.js                       # 英雄池搜索过滤
├─ guides/
│  ├─ keeper-of-the-light-n5.md    # 光法N5固定方案Markdown稿
│  ├─ nga-guide-review.md          # NGA攻略合理性评估与采纳清单
│  └─ validation-report.md          # 全英雄装备/纪念品/技能合法性校验报告
├─ heroes.html                     # 31英雄攻略索引（可搜索）
├─ heroes/                         # 31位英雄完整攻略页面（含 keeper_of_the_light.html 光法专页）
├─ raw/
│  ├─ source-page.html             # 原始图鉴页面快照
│  ├─ nga-guide.txt                # NGA社区经验帖1快照
│  ├─ nga-guide2.txt               # NGA社区经验帖2快照
│  └─ source-meta.json             # URL、抓取时间、Build、SHA-256、反馈来源
└─ data/
   ├─ codex-data.json              # 完整解析后的原始JSON（含assets等）
   ├─ hidden-mechanics-catalog.json# 图鉴13章隐藏机制计算表
   ├─ normalized/                  # 按主题拆分的规范化JSON
   └─ tables/                      # 可直接用Excel打开的CSV（UTF-8 BOM）
```

## 数据存量（Build 27487976）

| 数据 | 数量 | 主要文件 |
|---|---:|---|
| 英雄 | 31 | `data/normalized/heroes-index.json`、`hero-pools.json` |
| 装备与配方 | 209 | `data/normalized/equipment-index.json`、`data/tables/equipment.csv` |
| 纪念品自带效果 | 184 | `data/normalized/souvenirs.json`、`data/tables/souvenirs.csv` |
| 纪念品镶嵌词条 | 238 | `data/normalized/souvenir-affixes.json`、`data/tables/souvenir-affixes.csv` |
| 英雄技能强化 | 556 | `data/normalized/hero-skill-affixes.json`、`data/tables/hero-skill-affixes.csv` |
| 物品与镶孔定义 | 5 | `data/normalized/socket-affixes.json` |
| 图鉴条目总数 | 1,153 | `data/codex-data.json`、`data/normalized/items-by-category.json` |
| 普通关卡 / 首领 / 奖励关 | 36 / 9 / 7 | `stages.json`、`bosses.json`、`bonus-rounds.json` |
| 回合表 | 16 | `data/normalized/round-schedule.json`、`data/tables/round-schedule.csv` |
| 后台/前台NPC | 16 | `data/normalized/npcs.json`、`data/tables/npcs.csv` |
| 隐藏机制章节 | 13 | `data/hidden-mechanics-catalog.json`、`data/normalized/hidden-mechanics.json` |

## 规范化 JSON 字段说明

### `heroes-index.json`
每位英雄的：`name`, `primaryAttr`, `attackType`, `stats`, `unlock`, `shopItems`/`antiques`/`extraAntiques`, `coreSouvenirs`, `flexSouvenirs`, `skills`, `baseAbilities`。

### `equipment-index.json`
在原装备字段上增加：
- `socketCount`：递归展开配方得到的基础散件数，即镶孔数（按图鉴“孔位数=底层基础散件数”口径）。
- `leafComponentKeys` / `leafComponentNames`：底层散件列表。

### `souvenirs.json`
- `exclusiveHero`：英雄专属纪念品所属英雄；通用纪念品为 null。
- `coreHeroes` / `flexHeroes`：核心池/弹性池可用英雄。
- `affixIds`：该纪念品对应的可镶嵌词条 ID。

### `souvenir-affixes.json`
- `souvenirId` / `souvenirName`：词条影响的纪念品。
- `availableHeroes`：由所属纪念品在各英雄池中的可用性推导。

### `hero-skill-affixes.json`
字段 `hero`、`target`、`name`、`attrs`（label + 普通/罕见/稀有/传说四档；部分额外等级为 0/0/1/2）。

## CSV 表格

所有 CSV 均为带 BOM 的 UTF-8，可直接用 Excel/WPS 打开：

- `equipment.csv`：装备总表（含孔数、配方、属性、技能）。
- `souvenirs.csv`：184件纪念品总表与英雄池归属。
- `souvenir-affixes.csv`：238条纪念品词条与可用英雄。
- `hero-skill-affixes.csv`：556条技能强化。
- `hero-pools.csv`：全英雄长表（hero + category + id + name），适合筛选/VLOOKUP。
- `stages.csv` / `bosses.csv` / `round-schedule.csv` / `npcs.csv`：关卡、首领、回合商店与NPC。
- `kotl-n5-souvenir-ranking.csv`：光法 N5 三选一总排序。
- `kotl-n5-buy-plan.csv`：光法 N5 关1-13采购表。
- `kotl-n5-final-build.csv`：最终五件+第六格可选。
- `kotl-n5-affix-priority.csv`：技能/纪念品强化优先级。
- `hero-guides-summary.csv`：31英雄攻略总表（评级、定位、纪念品T0、推荐装备、裸价、校验）。

## 后续新增其他英雄攻略的建议流程

1. 在 `data/normalized/heroes-index.json` 或 `data.html` 查目标英雄的商店池、古董池、核心/弹性纪念品池。
2. 从 `souvenirs.json`、`souvenir-affixes.json`、`hero-skill-affixes.json` 取该英雄可用的纪念品与词条。
3. 从 `equipment-index.json` 取装备价格、孔数、配方、光环/主动，并结合 `hidden-mechanics.json` 的商店权重、经济、分桶与团队ROI表。
4. 参考 `data/normalized/kotl-n5-solo-plan.json` 的字段结构，写 `data/normalized/<hero>-n5-solo-plan.json`，再生成对应 HTML 页面与 CSV。
5. 新增页面后，在 `index.html`、`heroes/keeper_of_the_light.html`、`data.html` 的顶部导航中添加入口。

## 注意事项

- 本库是非官方图鉴数据，游戏热更频繁；使用前先看 `data/normalized/_manifest.json` 的 Build 与 dataRevision。
- 图鉴部分数值来自客户端解包/校准，页面注明 `calibrated` 的条目应在游戏内再确认。
- 绝对伤害/治疗数值会受关卡难度、敌方护甲/魔抗、等级、强化与队伍配置影响；攻略中的预算与DPS为模型估算，不是实战保底。
- 原始页面版权归原图鉴作者；Dota 2 游戏资料归 Valve Corporation 所有。本目录仅供个人查阅与攻略制作。


## GitHub Pages 部署

详细步骤见 [`GITHUB_PAGES.md`](GITHUB_PAGES.md)。最短版本：把 `midway-codex/` 内全部内容（**保留 `.nojekyll`**）上传为仓库根目录，然后在 GitHub 仓库 `Settings → Pages` 选 `Deploy from a branch → main → / (root)`。


## 与 omgdota.com 主页集成

目标地址：`https://www.omgdota.com/cosmicchaos/`。参考 [`GITHUB_PAGES.md`](GITHUB_PAGES.md) 与工作区根目录 `homepage-integration/`：把 `midway-codex` 复制为 `MicaDota2/homepage` 仓库下的 `cosmicchaos/`，并用 `homepage-integration/_includes/header.html`、`footer.html` 给主页导航和页脚加链接。新公开仓库 `cosmicchaos` 可同时作为独立源码/镜像。
