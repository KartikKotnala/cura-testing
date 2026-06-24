function snakeToCamel(key) {
  return key.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
}

export function keysToCamel(value) {
  if (value === null || value === undefined) return value;
  if (Array.isArray(value)) return value.map(keysToCamel);
  if (typeof value === 'object' && value.constructor === Object) {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [snakeToCamel(k), keysToCamel(v)])
    );
  }
  return value;
}
