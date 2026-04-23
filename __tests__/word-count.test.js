const { countWords, countLines } = require('../word-count');

describe('countWords', () => {
  test('counts words in a normal string', () => {
    expect(countWords('hello world')).toBe(2);
  });

  test('handles consecutive whitespace', () => {
    expect(countWords('  hello   world  ')).toBe(2);
  });

  test('returns 0 for empty string', () => {
    expect(countWords('')).toBe(0);
  });
});

describe('countLines', () => {
  test('counts lines with trailing newline', () => {
    expect(countLines('hello\nworld\n')).toBe(2);
  });

  test('returns 0 for empty string', () => {
    expect(countLines('')).toBe(0);
  });
});
