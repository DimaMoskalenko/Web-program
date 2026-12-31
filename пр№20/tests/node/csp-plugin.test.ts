// @vitest-environment node
import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { buildPolicy, hashInlineScripts } from '../../csp-plugin.js';

describe('csp-plugin', () => {
  it('обчислює sha256-хеш відомого вбудованого скрипту', () => {
    const script = 'document.documentElement.dataset.theme="dark";';
    const expectedHash = `'sha256-${createHash('sha256').update(script).digest('base64')}'`;
    const html = `<head><script>${script}</script></head>`;
    expect(hashInlineScripts(html)).toEqual([expectedHash]);
  });

  it('повертає порожній масив для сторінки без вбудованих скриптів', () => {
    expect(
      hashInlineScripts('<head><script type="module" src="/src/main.ts"></script></head>'),
    ).toEqual([]);
  });

  it('будує політику з усіма обовʼязковими директивами без unsafe-inline та unsafe-eval', () => {
    const policy = buildPolicy(["'sha256-abc='"], 'http://localhost:3000');
    for (const directive of [
      "default-src 'self'",
      "script-src 'self' 'sha256-abc='",
      "style-src 'self'",
      "img-src 'self' data:",
      "font-src 'self'",
      "connect-src 'self' http://localhost:3000",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ]) {
      expect(policy).toContain(directive);
    }
    expect(policy).not.toContain("'unsafe-inline'");
    expect(policy).not.toContain("'unsafe-eval'");
  });
});
