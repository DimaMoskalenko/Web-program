export interface GameSummary {
  id: string;
  title: string;
  genre: string;
  price: number;
}

export function filterByGenre(
  items: readonly GameSummary[],
  genre: string,
): readonly GameSummary[] {
  if (genre === 'all' || genre === '') return [...items];
  return items.filter((item) => item.genre === genre);
}

export function calculateStats(items: readonly GameSummary[]): {
  count: number;
  average: number | null;
} {
  if (items.length === 0) return { count: 0, average: null };
  const sum = items.reduce((acc, item) => acc + item.price, 0);
  return { count: items.length, average: sum / items.length };
}

export function requireElement<T extends Element>(
  container: ParentNode,
  selector: string,
  expectedClass: new () => T,
): T {
  const el = container.querySelector(selector);
  if (!(el instanceof expectedClass)) {
    throw new Error(`Відсутній або невалідний елемент: ${selector}`);
  }
  return el;
}
