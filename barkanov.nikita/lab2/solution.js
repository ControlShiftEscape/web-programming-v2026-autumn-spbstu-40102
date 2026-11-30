export function toAbbreviation(str) {
  if (typeof str !== 'string') {
    return '';
  }
  return (str.match(/\b\w/g) || []).join('').toUpperCase();
}
