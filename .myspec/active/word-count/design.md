# Design: word-count CLI

**Linked proposal**: ./proposal.md
**Status**: draft

## Context

word-count CLI 需要解析命令列參數取得檔案路徑，並把計算邏輯與 CLI 入口分離，讓 unit test 可以直接測 pure function 而不用 spawn process。

## Constraints

- 只依賴 Node.js built-in（不想為一個小工具帶入 npm 依賴）
- Jest 已安裝，測試只測 pure function
- 單一檔案 `word-count.js` 即可，不需要 module 化

## Options considered

### Option A：process.argv（built-in）
直接讀 `process.argv[2]` 取得路徑。
- 優點：零依賴，簡單
- 缺點：沒有 flag 支援，未來擴充困難

### Option B：minimist（npm）
用 `minimist` 解析 `--file`、`--format` 等 flag。
- 優點：擴充性好
- 缺點：多一個依賴，此功能不需要 flags

### Option C：commander（npm）
完整 CLI framework。
- 優點：help、version 自動產生
- 缺點：完全 overkill，MVP 不需要

## Decision

**選 Option A（process.argv）**。MVP 只有一個位置參數，零依賴最適合。YAGNI — 需要 flags 時再換。

## Architecture

```
word-count.js
  ├── countWords(text)   → pure function，回傳 number
  ├── countLines(text)   → pure function，回傳 number
  └── main()             → 讀 process.argv[2]，readFileSync，呼叫上面兩個，console.log
```

測試只測 `countWords` 和 `countLines`，不測 `main()`。

## Failure modes

| 情境 | 行為 |
|------|------|
| 沒給 file 參數 | `console.error` + exit 1 |
| 檔案不存在 | Node 原生 ENOENT 錯誤訊息 |
| 空檔案 | words: 0, lines: 0 |

## Open questions

- 結尾換行符要不要算一行？→ 定義：`text.split('\n').filter(Boolean).length`（不算尾端空行）
