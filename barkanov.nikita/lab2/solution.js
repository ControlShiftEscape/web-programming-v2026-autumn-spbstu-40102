export function toAbbreviation(str) {
    if (typeof str !== 'string') {
        return '';
    }
    
    return str.match(/[A-Z]/g)?.join('') || '';
}