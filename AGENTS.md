# AGENTS.md — yekaifrank.com 共享开发规则

本文件给所有维护本仓库的 AI 助手（Claude Code、ChatGPT / Codex 等）和人类协作者看。
开始任何工作前先读完本文件和 `PROJECT_STATUS.md`。规则冲突时，以 Frank 在对话里的最新指示为准。

---

## 1. 项目概况

| 项目 | 内容 |
|---|---|
| 网站 | https://yekaifrank.com （YEKAI Abrasives 外贸 B2B 独立站） |
| 负责人 | Frank（俞康远），YEKAI 销售负责人 |
| GitHub 仓库 | https://github.com/Yuuusama/YEkai1112 |
| 正式分支 | `main`（= 线上网站） |
| Frank 的本地仓库 | `C:\Users\22479\Documents\GitHub\YEkai1112`（用 GitHub Desktop 提交和推送） |
| 部署 | Netlify 连接 GitHub，`main` 有新提交就自动部署到正式站 |
| 构建 | 纯静态站，无构建命令。`netlify.toml`：`publish = "."`，`command = ""` |
| 语言 | 英文在根目录 `/`，西班牙语在 `/es/`（主要面向墨西哥） |

**Netlify 额度有限**：每次正式部署约消耗 15 个额度。所以改动要攒起来，一般**每月合并到 `main` 一次**，不要为一两处小改动单独部署。

---

## 2. 目录结构

```
/                      英文首页 index.html
/about/                工厂介绍
/wholesale/            批发条款页（起订量、付款、交期、证书）
/guides/<slug>/        英文买家指南（约 24 篇）
/products/<slug>/      英文产品页（约 23 个）
/steel-wire-wheel-brush/  /abrasive-filament-brush/  /abrasive-flap-disc/  /wire-grass-trimmer-head/
                       英文分类页
/es/...                西语对应页面：首页、/es/about/、/es/wholesale/、/es/guias/<slug>/、
                       /es/products/<slug>/（产品 slug 与英文相同）、西语分类页
/images/               产品与工厂图片（webp），子目录 abrasive/ flap/ packaging/（含 en/ es/ 包装效果图）
/documents/            证书与专利 PDF（CE、RoHS、UL 测试报告、钢丝轮专利、除草头外观专利）
*.css                  bundle-home.css / bundle-page.css / bundle-product.css / yekai.css 等样式
site.js                全站交互（导航、语言切换等）
app.js                 首页产品列表，读取首页里的 home-product-settings JSON
gallery.js             产品图片画廊
quote.js               产品页询价：所有询价按钮共用同一份选择
products.json、product-*.json   产品数据
sitemap.xml            站点地图（新增页面必须加进来）
robots.txt             允许全部抓取，指向 sitemap
_redirects             Netlify 301 重定向（旧网址 → 新网址）
netlify.toml           Netlify 配置
AGENTS.md / CLAUDE.md / PROJECT_STATUS.md   协作文档（已在 _redirects 里屏蔽，不对外公开）
```

---

## 3. 品牌与业务信息（写内容时只用这里的事实）

- 品牌写法统一为 **YEKAI**（全大写），全称 **YEKAI Abrasives**。不要写成 Yekai、YeKai、YEKAi。
- 工厂：中国浙江永康（Yongkang, Zhejiang, China），2002 年建厂，约 50 名工人。
- 联系方式：WhatsApp / 手机 **+86 198 8395 4016**（链接 `https://wa.me/8619883954016`），邮箱 **frank@yekaifrank.com**。
- 主营：钢丝轮、钢丝碗刷、扭丝/曲丝刷、带柄钢丝刷、磨料丝（尼龙磨料）刷、除草钢丝刷/除草头、百叶片（flap disc）。
- 贸易条款：EXW / FOB / CIF；墨西哥可做 DDP（西语页可写）。英文页写"全球出口"，西语页可突出墨西哥。
- 起订量：**一单 5,000 只**，可按每款 1,000 或 2,000 只拼款，可分 2–3 个包装设计；更小的单按情况报价。
- 付款：30% 定金，出货前付清余款。交期：大货约 10–30 天，以每单确认为准。样品空运。
- 包装：插卡、双泡壳、彩盒、纸卡都可以印客户品牌；有专业的包装效果图设计师。

### 内容红线（任何情况都不能违反）
1. **网站上绝不出现价格**（不写单价、价格区间、币种金额）。
2. **不编造规格**。尺寸、重量、装箱数、螺纹、丝径等只用已有页面或 Frank 确认过的数据；不确定就写 "Ask Frank" / "Consulta a Frank"。
3. **不用其他品牌的 logo、商标或带品牌的图片**。
4. **不加带 `offers` 的 Product 结构化数据**（没有价格会被 Google Search Console 判为无效）。
5. 不发布客户信息、聊天记录、提成或底价等内部信息。

---

## 4. 双语与网址规则

- 每个英文页面都有对应的西语页面，反之亦然。新增页面必须**两种语言一起加**。
- 每页都要有：自身的 `canonical`，以及 `hreflang="en"`、`hreflang="es"`、`hreflang="x-default"`（指向英文）三条 alternate 链接，双方互相指向。
- 西语用墨西哥常用说法：carda（钢丝刷）、carda copa（碗刷）、pulidora / amoladora（角磨机）、esmeril（砂轮机）、mayoreo（批发）、desbrozadora（割草机）。
- **不改、不删现有网址**。确实必须改的，在 `_redirects` 里加 301，并同步更新 sitemap 和所有内部链接。
- 网址统一以 `/` 结尾。

---

## 5. SEO 要求

- `<title>`：约 60 个字符以内，以 ` | YEKAI` 结尾，每页唯一。
- `meta description`：英文 ≤ 155 字符，西语 ≤ 160 字符，每页唯一；`og:title` / `og:description` 与之保持一致。
- 每页只有一个 `<h1>`。
- 所有图片都要有 `alt`，西语页用西语 alt。产品图片不要删，换图前先问 Frank。
- 指南页保留 FAQ 区块和 `FAQPage` 结构化数据；首页保留 `Organization` 结构化数据。
- 新页面要加进 `sitemap.xml`，并加内部链接（相关指南 ↔ 产品页 ↔ 批发页）。
- **必须保留**：`index.html` 和 `es/index.html` 里的 Pinterest 验证代码
  `<meta name="p:domain_verify" content="561007b46099a37ccb691dd12ffb8c81"/>`。
- 不要往 `robots.txt` 里加屏蔽规则（AI 爬虫和搜索引擎都要能抓）。

---

## 6. WhatsApp 引流（核心转化功能，不能破坏）

- 所有询价按钮都链到 `https://wa.me/8619883954016?text=<预填消息>`；预填消息按页面写，英文页英文、西语页西语。
- 产品页的 `quote.js`：`.product-direct-quote`、`.product-bottom-quote`、`.configuration-quote`、`#sticky-quote` 这几个按钮共用同一份规格选择，读取 `h1[data-gallery-name]` 和 `data-wa-prefix`。改产品页结构时不要删这些 class 和属性。
- 指南页顶部有"批量采购"框（`.guide-quick`），底部有 `.dist-cta` 批发入口，都要保留。

---

## 7. Git 协作流程（防止 Claude 和 Codex 互相覆盖）

1. **开工前**：
   - `git fetch origin`，在最新的 `origin/main` 上开分支。
   - 读 `PROJECT_STATUS.md` 的"进行中"表。如果别的 AI 正在改同一批文件，先停下来问 Frank。
   - 在"进行中"表里登记：谁、哪个分支、改哪些文件或目录、开始日期。
2. **分支命名**：Claude 用 `claude/<日期>-<主题>`，Codex 用 `codex/<日期>-<主题>`。例：`claude/2026-12-03-guide-titles`。
3. **只在自己的分支上提交**。不要提交到别人的分支，不要直接提交到 `main`。
4. **禁止**：`git push --force` 到 `main`；改写已推送的历史；整站从旧快照或 zip 重新生成覆盖仓库；未经 Frank 确认删除功能或页面。
5. **小步提交**：一个主题一个分支，提交说明写清楚改了什么、为什么。
6. **完工后**：
   - 更新 `PROJECT_STATUS.md`：版本记录、完成项、待办，并把自己从"进行中"表里移除。
   - 推送分支，开 Pull Request 到 `main`，在描述里列出改动的页面。
   - **合并到 `main` = 正式上线 = 消耗 Netlify 额度**。必须等 Frank 明确同意后，由 Frank 合并，或由 AI 在 Frank 同意后合并。
7. **冲突处理**：后合并的一方负责先 rebase 到最新的 `main`，逐个文件解决冲突，保留双方的改动；拿不准就问 Frank。
8. **版本标签**：每次上线后在 `main` 打标签，例如 `r29`、`r32`，便于回滚。
9. **AI 改动前要先征得 Frank 同意的操作**：提交、推送、合并、删除文件或功能、改网址、改 `netlify.toml` / `_redirects`。

---

## 8. 上线前检查清单

- [ ] 新增或修改的页面都有英文 / 西语对应页，hreflang 和 canonical 正确
- [ ] `sitemap.xml` 已包含新页面
- [ ] 全站搜索不到产品价格：`grep -rnE '(US\$|USD|MXN|RMB|¥|\$ ?[0-9])' --include=*.html .`
      （现有页面里"印版费 RMB 300/版、满 5,000 只免"是已上线的说明，不算产品单价；是否保留由 Frank 决定，见 PROJECT_STATUS.md）
- [ ] 品牌写法：`grep -rn 'YEKAi\|Yekai Abrasives' --include=*.html .` 结果为空
- [ ] 所有 `wa.me` 链接号码都是 8619883954016
- [ ] 手机宽度 390px 下页面没有横向滚动
- [ ] 本地预览检查：在仓库目录运行 `python -m http.server 8000`（Windows 用 `py -m http.server 8000`），浏览器打开 http://localhost:8000/
- [ ] `PROJECT_STATUS.md` 已更新

---

## 9. 部署后

1. 在 Netlify 确认部署成功，打开线上首页和改动的页面检查。
2. 在 Google Search Console 用"网址检查"请求收录主要改动页（每天限量，只提交重要的）。
3. 在 `main` 上打版本标签，更新 `PROJECT_STATUS.md` 的"当前线上版本"。

---

## 10. 分工与暗号（Claude ↔ GPT / Codex）

### 默认分工（Frank 可随时临时改）
| 谁 | 主要负责 | 尽量不动 |
|---|---|---|
| **Claude** | 文字内容和 SEO：标题、描述、指南（英/西）、产品文案、sitemap、hreflang、结构化数据、Search Console 数据分析 | 样式文件 `*.css`、`site.js`、`app.js`、版式结构 |
| **GPT / Codex** | 设计和功能：`*.css`、版式、图片处理、`site.js` / `app.js` / `gallery.js` / `quote.js` 等交互 | 页面文字、title / description、sitemap、`_redirects` |

两边都要改同一个文件时（例如产品页 HTML），先在 `PROJECT_STATUS.md` 的"进行中"表里登记，后来的一方等前一方合并后再动。

### 暗号
1. **开工口令**：Frank 说 `开工：<任务>`。
2. **开工回执**：AI 动手前第一句必须回：
   `已同步：main=<最新提交前 7 位>，进行中=<表里登记的内容或"无">，我改：<文件/目录>，分支：<分支名>`
   ——说明已经 fetch 最新代码、读过 AGENTS.md 和 PROJECT_STATUS.md，并且登记了。
3. **提交说明前缀**：Claude 的提交以 `[Claude]` 开头，Codex 的以 `[Codex]` 开头。
4. **完工口令**：AI 做完回：
   `完工：分支=<分支名>，改了<N>个文件，PROJECT_STATUS 已更新，未合并`
5. **上线口令**：只有 Frank 说 `上线` 才合并到 `main`。
6. **撞车口令**：发现对方正在改同一批文件，回 `撞车：<文件>`，然后停下等 Frank 决定。
