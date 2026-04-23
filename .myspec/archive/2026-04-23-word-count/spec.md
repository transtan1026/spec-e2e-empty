# Spec: word-count CLI

**Linked proposal**: ./proposal.md
**Linked design**: ./design.md

## Requirements

- R1: The system shall accept a file path as the first positional argument (`process.argv[2]`) and read its contents.
- R2: The system shall count words by splitting on whitespace (`/\s+/`) and filtering empty strings, returning the word count.
- R3: The system shall count lines by splitting on `\n` and filtering empty strings, returning the line count (trailing newline does not add a line).
- R4: The system shall output `words: N, lines: N` to stdout.
- R5: The system shall exit with code 1 and print a usage error if no file argument is provided.
- R6: The system shall return `words: 0, lines: 0` for an empty file.

## Acceptance Scenarios

### Scenario 1: 正常檔案計字計行（happy path）
- Given 一個內容為 `"hello world\nfoo bar baz\n"` 的檔案
- When 執行 `node word-count.js <file>`
- Then stdout 輸出 `words: 5, lines: 2`

### Scenario 2: 空檔案（edge case）
- Given 一個空檔案（內容為 `""`）
- When 執行 `node word-count.js <file>`
- Then stdout 輸出 `words: 0, lines: 0`

### Scenario 3: 連續空白（edge case）
- Given 一個內容為 `"  hello   world  \n"` 的檔案
- When 執行 `node word-count.js <file>`
- Then stdout 輸出 `words: 2, lines: 1`（連續空白只算一個分隔）

### Scenario 4: 沒有給參數（failure）
- Given CLI 不帶任何參數執行
- When 執行 `node word-count.js`
- Then stderr 印出使用說明，process 以 exit code 1 結束
