// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { includePartials, markCurrentPage } from '../../html-partials.js';

const PARTIALS: Record<string, string> = {
  'site-header.html':
    '<nav><a href="index.html">Каталог</a><a href="details.html">Деталі</a></nav>',
};

function loadPartial(name: string): string {
  const value = PARTIALS[name];
  if (value === undefined) {
    throw new Error(`ENOENT: відсутній фрагмент ${name}`);
  }
  return value;
}

describe('html-partials', () => {
  it('підставляє фрагмент і позначає лише поточну сторінку', () => {
    const out = includePartials(
      '<body><!-- include: site-header.html --></body>',
      'index.html',
      loadPartial,
    );
    expect(out).toBe(
      '<body><nav><a href="index.html" aria-current="page">Каталог</a><a href="details.html">Деталі</a></nav></body>',
    );
  });

  it('не змінює сторінку без директив', () => {
    expect(includePartials('<main>ok</main>', 'index.html', loadPartial)).toBe('<main>ok</main>');
  });

  it('кидає помилку для відсутнього фрагмента', () => {
    expect(() =>
      includePartials('<!-- include: missing.html -->', 'index.html', loadPartial),
    ).toThrow('ENOENT');
  });

  it('позначає поточне посилання', () => {
    expect(markCurrentPage('<a href="details.html">Деталі</a>', 'details.html')).toContain(
      'aria-current="page"',
    );
  });
});
