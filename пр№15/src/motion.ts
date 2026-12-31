export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function canUseViewTransitions(): boolean {
  return typeof document.startViewTransition === 'function' && !prefersReducedMotion();
}

export async function updateWithTransition(update: () => void): Promise<void> {
  if (!canUseViewTransitions()) {
    update();
    return;
  }
  await document.startViewTransition(update).finished;
}

export function buildTransitionName(id: string): string {
  const escaped = typeof CSS !== 'undefined' && typeof CSS.escape === 'function'
    ? CSS.escape(id)
    : id.replace(/[^a-zA-Z0-9_-]/g, '_');
  return `item-${escaped}`;
}

export function setTransitionName(image: HTMLImageElement, id: string): void {
  image.style.viewTransitionName = buildTransitionName(id);
}
