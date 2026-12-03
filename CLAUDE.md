# CLAUDE.md

本仓库由 Claude Code 和 ChatGPT / Codex 共同维护。所有共享开发规则都写在 AGENTS.md 里，下面这行会把它完整导入：

@AGENTS.md

## 给 Claude 的补充说明

- 每次开工先 `git fetch origin`，读 `PROJECT_STATUS.md`，在最新的 `origin/main` 上开 `claude/<日期>-<主题>` 分支。
- 仓库里的 HTML 就是唯一的源文件。**不要**用以前在 Claude 工作区里"从旧快照整站重新生成"的方式来覆盖仓库；那样会冲掉 Codex 或 Frank 直接在仓库里做的修改。需要批量修改时，写只针对当前文件、可重复运行的小脚本，先在分支上跑，再看 diff。
- 提交、推送、开 PR、合并到 `main` 之前，先跟 Frank 确认。合并到 `main` 会触发 Netlify 正式部署并消耗额度。
- 完工后更新 `PROJECT_STATUS.md`。
- 跟 Frank 用中文沟通；网站内容按页面语言写英文或墨西哥西语。
