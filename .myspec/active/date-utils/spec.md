# Spec: date-utils

**Linked proposal**: ./proposal.md

## Requirements

- R1: The system shall accept a JS Date object and a format string, returning a formatted date string.
- R2: The system shall support format `YYYY-MM-DD`, replacing YYYY with 4-digit year, MM with 2-digit month (01–12), DD with 2-digit day (01–31).
- R3: The system shall support format `MM/DD/YYYY`.
- R4: The system shall zero-pad month and day to 2 digits.
- R5: The system shall correctly handle December (month 12) without off-by-one error.

## Acceptance Scenarios

### Scenario 1: YYYY-MM-DD happy path
- Given a Date object for 2024-03-15
- When formatDate(date, 'YYYY-MM-DD') is called
- Then returns '2024-03-15'

### Scenario 2: MM/DD/YYYY format
- Given a Date object for 2024-03-15
- When formatDate(date, 'MM/DD/YYYY') is called
- Then returns '03/15/2024'

### Scenario 3: December edge case（觸發 debug）
- Given a Date object for 2024-12-25
- When formatDate(date, 'YYYY-MM-DD') is called
- Then returns '2024-12-25'（month must be 12, not 13 or 11）

### Scenario 4: January zero-pad
- Given a Date object for 2024-01-05
- When formatDate(date, 'YYYY-MM-DD') is called
- Then returns '2024-01-05'（both month and day zero-padded）
