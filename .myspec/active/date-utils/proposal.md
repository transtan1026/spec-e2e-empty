---
slug: date-utils
status: reviewing
created: 2026-04-23
issue: "#3"
pr: ""
---

# Proposal: date-utils

## Problem
JS 開發者需要格式化日期字串，但 `Date.toLocaleDateString()` 的跨瀏覽器行為不一致，引入 moment.js 等套件又太重。需要一個輕量的 pure function 解法。

## Proposal
提供 `formatDate(date, fmt)` pure function，接受 JS Date 物件和格式字串，回傳格式化的日期字串。支援 `YYYY-MM-DD` 和 `MM/DD/YYYY` 兩種格式。

## Approach
- 用 `date.getFullYear()`, `date.getMonth()`, `date.getDate()` 取得年月日
- 月份補 1（因 getMonth() 是 0-based）
- 用字串替換實作格式化

## Non-goals
- 時間部分（HH:mm:ss）
- Timezone 處理
- Locale 格式
- Parse from string

## Risks / Open questions
- `getMonth()` 回傳 0–11，實作時容易誤用導致月份 off-by-one

## Success criteria
- `npm test` 全過，包含 1 月、12 月 edge case
