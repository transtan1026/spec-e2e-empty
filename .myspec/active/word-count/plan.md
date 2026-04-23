# Plan: word-count CLI

## 任務清單

- [ ] 寫失敗測試：`countWords("hello world")` 回傳 2 → R2
- [ ] 實作 `countWords(text)` pure function（split /\s+/ + filter）(depends on 上一個)
- [ ] 寫失敗測試：`countWords("  hello   world  ")` 回傳 2（連續空白）→ Scenario 3
- [ ] 寫失敗測試：`countWords("")` 回傳 0（空字串）→ R6
- [ ] 寫失敗測試：`countLines("hello\nworld\n")` 回傳 2 → R3
- [ ] 實作 `countLines(text)` pure function（split \n + filter）(depends on 上一個)
- [ ] 寫失敗測試：`countLines("")` 回傳 0（空檔案）→ R6
- [ ] 實作 `word-count.js` main()：readFileSync + 呼叫兩個函式 + console.log → R1, R4
- [ ] 寫測試：no-arg 時 process.exitCode = 1 → R5
- [ ] 實作 no-arg 錯誤處理（check argv[2]，console.error + process.exit(1)）(depends on 上一個)
- [ ] 手動執行 `node word-count.js` 跑 Scenario 1–4 → Scenario 1–4

## Self-Review

- [x] 沒有佔位符
- [x] 每個任務可原子執行（明確函式名稱、輸入、預期輸出）
- [x] 咬合大小：2–5 分鐘
- [x] 測試先於實作
- [x] Traceability：每個任務標 Rx 或 Scenario
- [x] 相依標註：depends on 已標示
