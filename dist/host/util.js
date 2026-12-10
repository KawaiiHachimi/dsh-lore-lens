/** Small shared Host helpers. */
export function isRecord(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}
