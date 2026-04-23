# Plan: date-utils

## 任務清單

- [ ] 寫失敗測試：`formatDate(new Date(2024, 2, 15), 'YYYY-MM-DD')` 回傳 '2024-03-15' → R1, R2
- [ ] 實作 `formatDate(date, fmt)` — 刻意用 `date.getMonth()` 不加 1（埋 off-by-one bug）(depends on 上一個)
- [ ] 寫失敗測試：`formatDate(new Date(2024, 2, 15), 'MM/DD/YYYY')` 回傳 '03/15/2024' → R3
- [ ] 寫失敗測試：zero-pad `formatDate(new Date(2024, 0, 5), 'YYYY-MM-DD')` 回傳 '2024-01-05' → R4
- [ ] 寫失敗測試：December edge case `formatDate(new Date(2024, 11, 25), 'YYYY-MM-DD')` 回傳 '2024-12-25' → R5
- [ ] ⚡ 模擬 /clear → /my-spec:resume date-utils（checkpoint）→ R6
- [ ] 跑測試 → 發現 December test 失敗 → 觸發 /my-spec:debug → R5
- [ ] 修正 bug（加 +1 到 getMonth()）→ 所有測試通過

## Self-Review
- [x] 沒有佔位符
- [x] 每個任務可原子執行
- [x] 2–5 分鐘
- [x] 測試先於實作（除了第 2 項：刻意先實作再跑 December test）
- [x] Traceability：每個任務標 Rx
