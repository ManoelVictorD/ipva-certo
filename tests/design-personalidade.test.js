/** Regressão onda 2 (16/12/2026): gêmeos IPTU/IPVA — personalidade própria. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
const css = readFileSync('src/styles.css', 'utf8');
describe('personalidade', () => {
  it('camada onda 2 presente', () => { expect(css).toContain('Personalidade onda 2'); });
});
