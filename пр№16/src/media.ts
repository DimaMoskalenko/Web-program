export const IMAGE_WIDTHS = [320, 480, 640, 960] as const;

export const CARD_SIZES =
  '(width >= 64rem) 18rem, (width >= 40rem) 50vw, 100vw';

export const DETAIL_WIDE_SIZES = '(width >= 64rem) 50vw, 100vw';
export const DETAIL_SQUARE_SIZES = '100vw';

export function buildImagePath(id: string, width: number): string {
  return `images/${encodeURIComponent(id)}-${width}.webp`;
}

export function buildSrcset(
  id: string,
  widths: readonly number[] = IMAGE_WIDTHS,
): string {
  if (widths.length === 0) {
    return '';
  }
  return widths
    .map((width) => `${buildImagePath(id, width)} ${width}w`)
    .join(', ');
}
