import { createHash } from 'node:crypto';
import type { Plugin } from 'vite';

const INLINE_SCRIPT = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi;

export function hashInlineScripts(html: string): string[] {
  const hashes = new Set<string>();
  for (const match of html.matchAll(INLINE_SCRIPT)) {
    const content = match[1] ?? '';
    const digest = createHash('sha256').update(content).digest('base64');
    hashes.add(`'sha256-${digest}'`);
  }
  return [...hashes];
}

export function buildPolicy(scriptHashes: readonly string[], apiOrigin: string): string {
  const scriptSrc = scriptHashes.length > 0 ? `'self' ${scriptHashes.join(' ')}` : "'self'";
  const connectSrc = apiOrigin.trim() !== '' ? `'self' ${apiOrigin.trim()}` : "'self'";

  return [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    "style-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    `connect-src ${connectSrc}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ');
}

export function contentSecurityPolicy(apiOrigin: string): Plugin {
  return {
    name: 'content-security-policy',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        const policy = buildPolicy(hashInlineScripts(html), apiOrigin);
        return [
          {
            tag: 'meta',
            attrs: {
              'http-equiv': 'Content-Security-Policy',
              content: policy,
            },
            injectTo: 'head-prepend',
          },
        ];
      },
    },
  };
}
