const { countWords, countLines, main } = require('../word-count');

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

  test('counts 1 line for single line with trailing newline', () => {
    expect(countLines('  hello   world  \n')).toBe(1);
  });
});

describe('Scenario 1: happy path integration', () => {
  test('hello world\\nfoo bar baz\\n → words: 5, lines: 2', () => {
    const content = 'hello world\nfoo bar baz\n';
    expect(countWords(content)).toBe(5);
    expect(countLines(content)).toBe(2);
  });
});

describe('Scenario 4: no-arg exits with code 1', () => {
  test('exits with code 1 and prints usage to stderr when no file given', () => {
    const origArgv = process.argv;
    const origExit = process.exit;
    const origError = console.error;

    process.argv = ['node', 'word-count.js'];
    let exitCode;
    let errMsg;
    process.exit = (code) => { exitCode = code; };
    console.error = (msg) => { errMsg = msg; };

    main();

    process.argv = origArgv;
    process.exit = origExit;
    console.error = origError;

    expect(exitCode).toBe(1);
    expect(errMsg).toMatch(/Usage/);
  });
});
