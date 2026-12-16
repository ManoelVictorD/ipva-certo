// Regressao 16/12/2026 (AUD-05): infoEl.append(arrayDeElementos) imprimia
// "[object HTMLParagraphElement]" na pagina. append() nao achata array;
// as notas precisam entrar com spread.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');

describe('interface sem [object HTMLParagraphElement]', () => {
  it('notas entram no append com spread, nunca como array cru', () => {
    expect(main).toMatch(/\.\.\.\w+\.notas\.map\(/);
    expect(main).not.toMatch(/^\s+\w+\.notas\.map\(/m);
  });
});
