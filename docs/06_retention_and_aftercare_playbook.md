# 售后与追踪护城河手册（Retention & Aftercare Playbook）

## 1. 购后 30 天追踪节奏

| 节点 | 触达主题 | 核心动作 | 是否需要自建 API |
| :--- | :--- | :--- | :--- |
| **Day 0** | 立即交付（PDF + Notion） | Gumroad / Lemon Squeezy 自动发送下载页与 Notion 模板复制链接 | **否**（平台原生） |
| **Day 3** | 职场边界首次回访 | 引导使用 Part 2 `Boundary-Capacity-Next Step` 牌阵处理本周 1 个真实请求 | **是**（邮件服务商自动化序列） |
| **Day 14** | 五行倦怠自检 | 提醒核对 Wood/Fire/Earth/Metal/Water 倦怠信号，附免费抽牌工具回流链接 | **是**（邮件服务商自动化序列） |
| **节气前 2 天** | 节气切换复盘提醒 | 提前推送当期节气能量提示，引导打开 Part 1 对应节气页（或由用户本地导入 `.ics` 日历） | **可选**（`.ics` 无需 API） |

---

## 2. 零/低成本自动化方案
- **零成本方案（Static + `.ics`）**：用户在 `daily-tarot-prototype.html` 直接下载节气复盘 `.ics` 日历提醒与 `.md` 今日档案，完全不依赖后端。
- **低成本自动化方案（Webhook + ConvertKit / Beehiiv）**：Gumroad 购买成功触发 Webhook → 将买家标签打入邮件服务商 → 自动触发 Day 3 / Day 14 序列邮件（API Key 仅存放在 Worker 环境变量）。
