# 第三阶段 MVP 交付物汇总说明（Deliverables Summary）

## 1. 交付文件清单

| 类别 | 文件路径 | 说明 |
| :--- | :--- | :--- |
| 英文样稿 1 | `content/sample-three-card-spread.md` | 面向决策疲劳与焦虑的 3 张牌阵指南（含 SEO Frontmatter、内链占位与 Disclaimer）。 |
| 英文样稿 2 | `content/sample-angel-number-444.md` | 面向习惯审计与内在稳定性的 444 天使数字指南（含 SEO Frontmatter、内链占位与 Disclaimer）。 |
| 互动原型 | `src/daily-tarot-prototype.html` | 单文件可独立运行的每日单牌抽牌原型（暗黑学院风、8 张大阿卡那、按日种子锁定 + 手动重抽、内置免责声明）。 |
| 站点地图脚本 | `scripts/generate_sitemap.py` | 自动解析 `content/*.md` 与工具路由，生成并校验 `public/sitemap-posts.xml`、`public/sitemap-tools.xml` 与 `public/sitemap.xml`。 |

---

## 2. 差异化与去重说明
- **视角去重**：`sample-three-card-spread.md` 聚焦“认知打断与行动优先级（Mind–Body–Action）”；`sample-angel-number-444.md` 聚焦“生活系统审计与边界（Structure & Foundation）”，避免重复使用空泛的疗愈套话。
- **内链占位**：两篇样稿均已预埋指向 `/tools/daily-tarot-pull/`、`/tools/life-path-angel-number-lookup/` 及 Phase 2 规划文章的内链占位。
- **原型合规与体验**：`daily-tarot-prototype.html` 默认基于当日日期哈希锁定抽牌结果，同时支持手动洗牌与恢复当日锁定牌，底部固定展示娱乐与自我探索免责声明。

---

## 3. 本地验证步骤
1. **验证互动原型**：直接在浏览器中打开 `D:\tarot-astrology-blog\src\daily-tarot-prototype.html`，测试“Reshuffle / Draw New Card”与“Restore Today's Locked Card”按钮是否正常工作。
2. **生成并校验站点地图**：在 `D:\tarot-astrology-blog` 目录下运行：
   ```bash
   python scripts/generate_sitemap.py
   ```
   检查 `public/` 目录下是否成功生成 `sitemap.xml`、`sitemap-posts.xml` 与 `sitemap-tools.xml`。
