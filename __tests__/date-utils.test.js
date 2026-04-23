const { formatDate } = require('../date-utils');

describe('formatDate', () => {
  test('YYYY-MM-DD format for March 15 2024', () => {
    expect(formatDate(new Date(2024, 2, 15), 'YYYY-MM-DD')).toBe('2024-03-15');
  });

  test('MM/DD/YYYY format', () => {
    expect(formatDate(new Date(2024, 2, 15), 'MM/DD/YYYY')).toBe('03/15/2024');
  });

  test('zero-pads month and day', () => {
    expect(formatDate(new Date(2024, 0, 5), 'YYYY-MM-DD')).toBe('2024-01-05');
  });

  test('December edge case - month must be 12', () => {
    expect(formatDate(new Date(2024, 11, 25), 'YYYY-MM-DD')).toBe('2024-12-25');
  });
});
