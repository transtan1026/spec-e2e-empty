## Brainstorm（2026-04-23）

`formatDate(date, fmt)` 日期格式化 utility：接受 JS Date 物件和格式字串，回傳格式化後的日期字串。MVP 支援 `YYYY-MM-DD` 和 `MM/DD/YYYY` 兩種格式，不做時間、timezone、locale。

### 重點討論
- 解決誰的問題：需要一致格式化日期的 JS 開發者，不想引入 moment.js 等重型套件
- MVP：formatDate(date, 'YYYY-MM-DD') 和 formatDate(date, 'MM/DD/YYYY')
- 刻意不做：time formatting、timezone、locale、parse from string
- 成功標準：unit test 全過，包含邊界日期（1 月、12 月）

## GitHub
Issue: #3 https://github.com/transtan1026/spec-e2e-empty/issues/3
