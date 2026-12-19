/**
 * Regressão auditoria especializada 19/12/2026 (AUD-04/AUD-05): axe
 * serious scrollable-region-focusable x2 nas tabelas do calendário e
 * erro de console CSP por bloco <style> inline sob style-src 'self'.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

describe('auditoria 19/12/2026: scrollable-region-focusable e CSP inline style', () => {
  it('toda tabela rolável é focável, região nomeada', () => {
    const regioes = main.match(/class: 'cartao tabela-rolavel'[^}]*}/g) ?? [];
    expect(regioes.length).toBe(2);
    for (const r of regioes) {
      expect(r).toContain("tabindex: '0'");
      expect(r).toContain("role: 'region'");
      expect(r).toContain("'aria-label':");
    }
  });
  it('index.html não tem bloco <style> inline e a CSP continua style-src self', () => {
    expect(html).not.toContain('<style');
    expect(html).toContain("style-src 'self'");
    expect(html).not.toContain('unsafe-inline');
  });
  it('regras do skip-link vivem na folha externa', () => {
    expect(css).toContain('.skip-link{position:absolute;left:-9999px');
    expect(css).toContain('.skip-link:focus{left:0}');
  });
});
