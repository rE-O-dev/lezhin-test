export function urlSearchParamsToRecord(params: unknown): Record<string, string> {
  const record: Record<string, string> = {};
  if (typeof params === 'object' && params !== null && typeof (params as URLSearchParams).entries === 'function') {
    for (const [key, value] of (params as URLSearchParams).entries()) {
      record[key] = value;
    }
  }

  return record;
}
