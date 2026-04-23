function pad(n) {
  return String(n).padStart(2, '0');
}

function formatDate(date, fmt) {
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = date.getMonth() + 1; // 0-based → 1-based
  const day = date.getDate();
  return fmt
    .replace('YYYY', year)
    .replace('MM', pad(month))
    .replace('DD', pad(day));
}

module.exports = { formatDate };
