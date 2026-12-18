# 用户输入资料分级与 API 接入边界（Intake Fields & API Architecture）

## 1. 三层输入资料分级规范

| 分级 | 适用场景 | 必填字段 | 可选字段（严禁强制） | 校验与隐私说明 |
| :--- | :--- | :--- | :--- | :--- |
| **L1（免填隐私）** | 每日单牌抽牌、五行/节气对照 | 无（仅本地日期与时区） | 无 | 100% 前端计算，数据仅存 `localStorage`（无痕模式自动降级），不上传服务器。 |
| **L2（留资转化）** | 发送详尽分析邮件、领取免费样刊 | `email`（标准邮箱正则） | `scenario`（Career / Boundaries / Transition）、`blocker`（一句话卡点）、`birth_date`（仅用于节气/元素对照） | 必须提供一键退订占位；`birth_date` 仅作当次生成使用，不落库。 |
| **L3（付费定制）** | \$19–\$29 个性化星盘/灵数深度 PDF 报告 | `email`、`birth_date`（YYYY-MM-DD） | `birth_time`（HH:MM，默认 Noon 兜底）、`birth_place`（城市名） | 明确提示“出生时间/地点为可选”，支付成功后通过一次性安全链接交付。 |

---

## 2. 零 API 成本 vs. 需 API/Webhook 模块边界

### 零 API 成本模块（纯静态 / 前端执行）
- 每日单牌抽牌（按日种子锁定 + 对比抽牌）
- 二十四节气自动匹配与五行调和提示
- `.md` 今日档案导出、`.ics` 节气日历提醒导出、`.html` 离线邮件预览下载
- `$9.99 Workbook` 样刊预览与 `window.print()` PDF 导出

### 需 API / Webhook 模块（服务端 / Edge Worker）
1. **邮件投递（Resend / Postmark）**：`api/send-reading.example.mjs`，Key 存放在 `process.env.RESEND_API_KEY`。
2. **支付回调（Gumroad / Lemon Squeezy Webhook）**：验证签名后触发邮件服务商打标（Day 3 / Day 14 售后序列）。
3. **LLM 个性化长文（仅 L3 付费报告）**：按需调用，必须配合缓存键控制成本。

---

## 3. 缓存键设计（控制 LLM 与计算成本）
- **L2 邮件模板**：基于 `{mode}:{card_id}:{orientation}:{solar_term}:{scenario}` 拼接静态模板，**零 LLM 调用**。
- **L3 付费报告缓存键**：`report:v1:{sha256(birth_date + '|' + (birth_time || 'noon') + '|' + scenario)}`  
  相同出生日期与场景的重复请求直接命中缓存（TTL 30 天），避免重复调用 LLM。
