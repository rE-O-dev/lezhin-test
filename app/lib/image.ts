import { parseSearchParamAsNumber } from './parseSearchParams';

export function getImageSizeFromUrl(url: string, defaultWidth = 130, aspectRatio = 1.5) {
  try {
    const parsed = new URL(url);
    const params = Object.fromEntries(parsed.searchParams.entries());

    const width = parseSearchParamAsNumber(params, 'width', defaultWidth);
    const height = Math.round(width * aspectRatio);

    return { width, height };
  } catch {
    return { width: defaultWidth, height: Math.round(defaultWidth * aspectRatio) };
  }
}
