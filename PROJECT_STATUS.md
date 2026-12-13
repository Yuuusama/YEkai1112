# PROJECT_STATUS.md — yekaifrank.com 项目状态

> 每个 AI 开工前先读这里，完工后更新这里。只追加或修改与自己工作相关的部分，不要删别人的记录。
> 最后更新：2026-12-13，Claude

---

## 1. 当前线上版本

| 项目 | 内容 |
|---|---|
| 线上版本 | **r29** |
| `main` 提交 | `e5b9c9b`（2026-11-29，提交说明 "R29"） |
| 核对结果 | 2026-12-03 核对：GitHub `main` 与 r29 打包文件逐个比对完全一致；线上 yekaifrank.com 显示的也是 r29 内容（例如角磨机碗刷指南标题仍为旧标题） |
| 部署方式 | Netlify 自动部署 `main` |

---

## 2. 进行中（开工前登记，完工后删除自己这一行）

| 谁 | 分支 | 改动范围 | 开始日期 | 状态 |
|---|---|---|---|---|
| Claude | `claude/2026-12-03-collab-r32` | 协作文档 + r32 的 18 个页面（已推送 db40ebe）；12-08 追加：6 个西语页面用墨西哥叫法（carda de nylon、minipulidora）+ sitemap 更新日期（写在 Frank 本地仓库，待提交） | 2026-12-03 | **未合并，等 Frank 说"上线"** |

---

## 3. 已完成功能（截至 r29）

- 英文 / 西语双语站，hreflang + canonical 全站配对；西语面向墨西哥。
- 首页：产品分类、包装滑动展示（含英/西包装效果图）、工厂介绍、目录、证书。
- 4 个分类页：钢丝轮刷、磨料丝刷、百叶片、除草钢丝刷。
- 约 23 个产品页（英/西各一套），含规格表、图片画廊、配置选择、WhatsApp 询价（quote.js 共用选择）。
- 磨料丝刷按形状拆成 7 个页面：杆平、杆碗、笔刷、孔平、带螺母孔平、带螺母碗形、套装。
- 约 24 篇英文买家指南 + 22 篇西语指南，带 FAQ 结构化数据。
- 批发条款页 `/wholesale/`、`/es/wholesale/`：起订量、付款、交期、证书 PDF。
- 全站 B2B 信息条：起订量 5,000 只/单可拼款、空运样品、交期 10–30 天、30% 定金。
- 设计由 ChatGPT（GPT 设计稿 r19）和 Claude 合并而成。
- Google Search Console 已验证（DNS），sitemap 已提交。

---

## 4. 已做完但未上线（r32，在 Claude 工作区）

相对 r29 改了 18 个文件，网址都没变：

1. 首页 `index.html`、`es/index.html`：加 Pinterest 验证 meta。
2. 10 篇高曝光指南重写 `<title>` / `description` / `og` 标签，并在第一段后加"批量采购"框（产品链接 + WhatsApp）：
   - guides/wire-brush-for-rust-and-paint-removal、wire-cup-brush-for-angle-grinder、knotted-vs-crimped-wire-brush、wire-brush-sizes-and-threads、wire-brush-vs-flap-disc、wire-brush-for-drill、wire-wheel-for-bench-grinder、wire-wheel-vs-cup-brush
   - es/guias/carda-copa-para-pulidora（另加一句 "carda para pulidor"）、es/guias/carda-circular-o-carda-copa
3. 6 个页面标题或描述加尺寸 / Wholesale / mayoreo：products/crimped-wire-cup-brushes、products/red-knotted-wire-cup-brush、products/twisted-wire-grass-trimmer-heads、products/3-and-6-bundle-wire-trimmer-heads、wire-grass-trimmer-head、es/products/crimped-wire-cup-brushes。

Pinterest 已用 DNS TXT 记录验证，网页里的 meta 是备用。


### 12-08 追加（同一分支，待提交）
- Search Console 墨西哥 7 天查询词：carda trenzada、que es una carda、carda de nylon、carda pulidora、carda para minipulidor。网站原来全站没有 "minipulidora"，西语磨料丝页用的是 "cepillos de nylon"。
- 改了 6 个西语页面的标题和描述，碗刷指南加了一句 minipulidora：es/abrasive-filament-brush、es/products/abrasive-filament-brushes、es/products/abrasive-cup-brush-with-nut、es/guias/carda-copa-para-pulidora、es/products/red-knotted-wire-cup-brush、es/products/crimped-wire-cup-brushes。
- sitemap.xml 的 lastmod 原来 91 页停在 2026-11-16，现在按每个文件真实的最后修改日期填写。
- 12-13 再追加：28 天数据里西语出现 "tipos de cardas"（14 次）、"cepillo de nylon abrasivo"。es/guias/carda-circular-o-carda-copa 改标题为"Tipos de cardas…"，加了"Tipos de cardas"一节（含"qué es una carda"的定义和 4 种产品链接）；西语磨料丝分类页标题加上"(cepillo de nylon)"。

---

## 5. 版本历史

| 版本 | 日期 | 主要内容 |
|---|---|---|
| 初版 | 2026-10-27 | 网站上线（GitHub 网页上传） |
| — | 10-28 ~ 11-14 | 多次文件更新 |
| r17 | 2026-11-18 | SEO、指南扩充、产品页整理 |
| r19 | 2026-11-23 | GPT 设计稿、磨料丝产品拆分、包装展示 |
| r29 | 2026-11-29 | GPT 设计 + Claude 内容合并；批发页；起订量 5,000 可拼款；B2B 信息条；证书文档区 |
| r32 | 未上线 | 见第 4 节 |

---

## 6. 存在的问题

- Search Console：大量产品页处于"已发现 - 尚未编入索引"（网站新，Google 还没抓取）。
- 曝光约每天 100 次，平均排名约 20，点击很少；曝光主要来自英文指南。
- 部分页面写有"印版费 RMB 300/版，满 5,000 只免"，需要 Frank 确认是否保留在网站上。
- Netlify 额度有限，每次正式部署约 15 个额度。
- Claude 目前没有本仓库的推送权限。现在的做法：Frank 电脑上用 GitHub Desktop 管理本地仓库 `C:\Users\22479\Documents\GitHub\YEkai1112`；Claude 把改好的文件写进这个文件夹，Frank 在 GitHub Desktop 里检查、提交、推送。
- 待 Frank 提供的数据：5 件套和 6 件套套装的具体尺寸；带螺母平轮的尺寸、重量、装箱数；孔装碗形的孔径和照片。

---

## 7. 后续待办

- [ ] Frank 确认后上线 r32。
- [ ] 上线后在 `main` 打标签 `r29`（补打）和 `r32`。
- [ ] 加 `llms.txt`（给 AI 搜索看的网站简介）。
- [ ] 提交 Bing Webmaster Tools（可从 Search Console 导入）。
- [ ] 新增 B2B 指南："一个 20 尺 / 40 尺柜能装多少"（需要 Frank 确认柜容和装柜数据）。
- [ ] 每月初看 Search Console：查询数、网页、国家，另看墨西哥筛选；按数据优化排名 8–20 名的页面。
- [ ] 西语新内容：carda para esmeril、carda para taladro 等墨西哥叫法。
- [ ] 建议在 Netlify 关闭分支部署和 PR 部署预览，避免意外消耗额度。
