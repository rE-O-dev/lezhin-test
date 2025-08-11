export type SearchParams = Record<string, string>;

export function parseSearchParamAsString(params: SearchParams, key: string, defaultValue = ''): string {
  const val = params[key];
  return val ?? defaultValue;
}

export function parseSearchParamAsNumber(params: SearchParams, key: string, defaultValue = 0): number {
  const str = parseSearchParamAsString(params, key);
  if (str === '') return defaultValue;
  const num = Number(str);
  return isNaN(num) ? defaultValue : num;
}

export function parseSearchParamAsBoolean(params: SearchParams, key: string, defaultValue = false): boolean {
  const str = parseSearchParamAsString(params, key).toLowerCase();
  if (str === 'true') return true;
  if (str === 'false') return false;
  return defaultValue;
}

export function parseSearchParamAsEnum<T extends string>(
  params: SearchParams,
  key: string,
  allowed: readonly T[],
  defaultValue: T
): T {
  const str = parseSearchParamAsString(params, key);
  return allowed.includes(str as T) ? (str as T) : defaultValue;
}
