# 终审与上线前核对清单（Final Audit & Launch Checklist）

## 1. 本轮终审补改汇总
1. **英文样稿强化**：
   - `content/sample-three-card-spread.md` 与 `content/sample-angel-number-444.md` 均已补齐结构化内链占位与锚文本说明（`Primary Tool CTA`、`Cluster Article`、`Cross-Category Pairing`），剔除宿命论表述，保留底部标准 Disclaimer。
2. **互动原型加固**：
   - `src/daily-tarot-prototype.html` 升级为“本地日期 + 时区”种子锁定，新增 `safeStorageGet/Set` 降级保护（兼容无痕/隐私模式），支持页面刷新保留当日对比状态，并确保底部免责声明清晰可见。
3. **站点地图脚本升级**：
   - `scripts/generate_sitemap.py` 新增 `--base-url` 与 `SITE_BASE_URL` 环境变量支持（默认占位符时输出 `[WARN]` 提示）；`sitemap.xml` 主索引改为聚合子地图真实最新 `<lastmod>`；内置 XML 合法性（`ET.fromstring`）与单文件 2,000 条上限校验。
4. **数据与垂直化规范**：
   - 新建 `docs/02b_data_sourcing_and_vertical_rubric.md`，明确 4 类数据采集源、首批 20 篇选题 100 分制打分表及东方玄学克制嫁接规则。

---

## 2. 脚本回归复测结果
- **执行命令**：`python scripts/generate_sitemap.py`（于 `D:\tarot-astrology-blog`）
- **退出码**：`0`
- **输出产物**：
  - `public/sitemap-posts.xml`（2 URLs，`latest=2026-12-18T12:00:00+00:00`）
  - `public/sitemap-tools.xml`（2 URLs，`latest=2026-12-18T12:00:00+00:00`）
  - `public/sitemap.xml`（主索引，引用上述 2 个子地图）

---

## 3. GSC 提交前人工核对项（Launch Gate）
- [ ] **正式域名替换**：部署前使用 `SITE_BASE_URL=https://yourdomain.com python scripts/generate_sitemap.py` 重新生成生产环境站点地图，确认无 `domain.com` 残留。
- [ ] **`robots.txt` 部署**：确认 `public/robots.txt` 已就位，包含 `Disallow: /*?*` 与正确的 `Sitemap:` 指向。
- [ ] **三大合规页上线**：确认 `/disclaimer/`、`/privacy-policy/`、`/affiliate-disclosure/` 已部署并在全站 Footer 固定露出。
- [ ] **隐私与退订入口**：确认邮件订阅（ConvertKit / Beehiiv）包含一键退订（Unsubscribe）链接，Cookie 横幅符合 GDPR/CCPA 要求。
- [ ] **参数页 `noindex`**：确认工具带参 URL（如 `?card=`、`?dob=`）输出 `<meta name="robots" content="noindex, follow">` 且 `canonical` 指向主工具页。

---

## 4. 下一步发布建议
1. **第 1 批上线（Week 1）**：优先部署静态框架 + 3 大合规页 + `Daily One-Card Tarot Pull` 工具页 + 首批 5 篇高分基石文章（#1, #2, #9, #14, #16）。
2. **GSC 提交**：在 Google Search Console 验证域名所有权后，仅提交主索引 `https://yourdomain.com/sitemap.xml`。
3. **冷启动引流**：为 `sample-three-card-spread.md` 与 `sample-angel-number-444.md` 制作 2–3 张极简竖版 Pinterest Pin 图，同步测试工具页邮件订阅转化率。


---

## 5. UI 与东方元素升级记录（Phase 4）
- **原型升级**：`src/daily-tarot-prototype.html` 已升级为“深空墨金 + 节气星轨”视觉体系，新增 3D 翻牌动画、洗牌动效、卡面微光、可选 Web Audio 提示音（默认静音），以及 `Daily Tarot` / `Eastern Resonance（五行与节气对照）` 双模式切换。
- **东方元素克制融入**：内置五行（Wood / Fire / Earth / Metal / Water）调和提示、二十四节气自动匹配徽章与签文式意象编号，保持欧美现代疗愈英语主叙事，无绝对宿命论表述。
- **对比与合规**：支持“抽牌对比（并排显示当日锁定牌与新抽牌）”及“恢复当日锁定牌”，保留无痕模式 `localStorage` 降级容错与底部固定 Disclaimer。


---

## 6. 变现闭环与首发包核对记录（Phase 5）
- **垂直切口锁定**：已在 `docs/05_vertical_focus_and_launch_pack.md` 锁定 **Workplace Decisions, Boundaries & East-West Rhythm**，并筛选出首批 5 篇高转化首发文章。
- **数字产品 MVP**：已创建 `products/solar-rhythm-tarot-workbook-v1.md`（\$9.99 复盘手册，含 12 个月节气复盘、3 张职场决策牌阵、五行自检清单及购买后邮件文案）。
- **原型转化钩子**：`src/daily-tarot-prototype.html` 结果区下方已新增克制的转化条（`Save Today's Sign` 与 `Preview $9.99 Workbook`），不遮挡核心抽牌与底部 Disclaimer。
- **回归校验**：已重跑 `python scripts/generate_sitemap.py --base-url https://markmilk20020610-art.github.io/stillness-and-arcana/`，退出码为 `0`。
