import { describe, expect, it } from 'vitest';
import { toSafeStoreUrl, toSafeUrl } from '../src/safe-url.js';

const BASE =
  '[https://dimamoskalenko.github.io/Web-program/](https://dimamoskalenko.github.io/Web-program/)';

describe('toSafeUrl', () => {
  it.each([
    ['javascript:alert(1)', null],
    ['JavaScript:alert(1)', null],
    ['  javascript:alert(1)', null],
    ['data:text/html,<script>alert(1)</script>', null],
    ['vbscript:msgbox(1)', null],
    ['http://[::1', null],
    [
      '[https://store.steampowered.com/app/292030/](https://store.steampowered.com/app/292030/)',
      '[https://store.steampowered.com/app/292030/](https://store.steampowered.com/app/292030/)',
    ],
    [
      '[http://example.com/game](http://example.com/game)',
      '[http://example.com/game](http://example.com/game)',
    ],
    [
      'details.html?id=g1',
      '[https://dimamoskalenko.github.io/Web-program/details.html?id=g1](https://dimamoskalenko.github.io/Web-program/details.html?id=g1)',
    ],
  ])('перевіряє адресу %s', (input, expected) => {
    expect(toSafeUrl(input, BASE)).toBe(expected);
  });

  it('перевіряє дозволені домени магазинів відеоігор', () => {
    expect(
      toSafeStoreUrl(
        '[https://store.steampowered.com/app/1245620/](https://store.steampowered.com/app/1245620/)',
        BASE,
      ),
    ).toBe(
      '[https://store.steampowered.com/app/1245620/](https://store.steampowered.com/app/1245620/)',
    );
    expect(
      toSafeStoreUrl('[https://evil.example/app/1](https://evil.example/app/1)', BASE),
    ).toBeNull();
    expect(toSafeStoreUrl('javascript:alert(1)', BASE)).toBeNull();
  });
});
