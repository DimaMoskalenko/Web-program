export function findGameById(items, id) {
  if (!id) return null;
  return items.find((item) => item.id === id) ?? null;
}
