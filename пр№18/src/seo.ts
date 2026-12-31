import type { GameItem } from './types/game-item.js';

export function updatePageMeta(item: GameItem): void {
  document.title = `${item.title} — каталог відеоігор`;
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription instanceof HTMLMetaElement) {
    metaDescription.setAttribute('content', item.description);
  }
}

export function buildGameJsonLd(item: GameItem, pageUrl: string): string {
  const payload = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: item.title,
    description: item.description,
    genre: item.genre,
    gamePlatform: [...item.platforms],
    datePublished: String(item.releaseYear),
    url: pageUrl,
    offers: {
      '@type': 'Offer',
      price: String(item.price),
      priceCurrency: 'UAH',
      availability: item.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
  };
  return JSON.stringify(payload);
}
