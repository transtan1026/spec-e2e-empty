---
slug: word-count
status: reviewing
created: 2026-04-23
issue: "#1"
pr: ""
---

# Proposal: word-count CLI

## Problem
開發者在 CLI 環境中需要快速知道一個文字檔的字數與行數，目前只能靠 `wc` 指令，但跨平台輸出格式不一致（macOS vs Linux），造成腳本難以依賴。

## Proposal
提供一個 Node.js CLI 工具 `word-count.js`，接受一個檔案路徑，輸出該檔案的字數（words）與行數（lines），輸出格式固定，跨平台一致。

## Approach
- `node word-count.js <file>` 讀取檔案內容
- 用空白字元分割計算字數（words）
- 用換行符計算行數（lines）
- 輸出格式：`words: N, lines: N`

## Non-goals
- stdin 讀取（`cat file | node word-count.js`）
- 多檔案 / glob 模式
- --format 選項或 JSON 輸出
- 字元數（chars）計算

## Risks / Open questions
- 空白行的計算：結尾換行符是否算一行？（定義：`split('\n')` 後 filter 空字串）
- 多餘空白的字數：連續空白算幾個字？（定義：`split(/\s+/).filter(Boolean)`）

## Success criteria
- `npm test` 全過（包含 happy path + edge case）
- `node word-count.js <file>` 在 macOS 輸出正確結果
