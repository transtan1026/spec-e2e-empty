const fs = require('fs');

function countWords(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

function countLines(text) {
  return text.split('\n').filter(Boolean).length;
}

function main() {
  const file = process.argv[2];
  if (!file) {
    console.error('Usage: node word-count.js <file>');
    process.exit(1);
    return;
  }
  let content;
  try {
    content = fs.readFileSync(file, 'utf8');
  } catch {
    console.error(`Error: cannot read file '${file}'`);
    process.exit(1);
    return;
  }
  console.log(`words: ${countWords(content)}, lines: ${countLines(content)}`);
}

if (require.main === module) main();

module.exports = { countWords, countLines, main };
