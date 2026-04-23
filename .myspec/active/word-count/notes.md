## Brainstorm（2026-04-23）

Node.js CLI 工具，讓開發者用 `node word-count.js <file>` 取得文字檔的字數與行數。MVP 只做讀檔 + 計字 + 計行，不做 stdin、glob 多檔、encoding 選項。成功標準：`npm test` 全過，CLI 回傳正確字數與行數。

### 重點討論
- 解決誰的問題：開發者需要快速確認文字檔大小
- MVP：file path argument → 輸出 words: N, lines: N
- 刻意不做：stdin、多檔案、--format 選項
- 成功標準：unit test 全過 + 手動 CLI 驗證

## GitHub
Issue: #1 https://github.com/transtan1026/spec-e2e-empty/issues/1

## Execution Routing（2026-04-23）
- 模式：(2) 主 session 逐一執行
- 原因：任務形成強相依鏈，test → impl 線性順序
