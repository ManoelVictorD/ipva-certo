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

// Regressao AUD-02 22/12/2026: clicar na navegacao (Simulador, Calendario...)
// parava com o titulo da secao sob o cabecalho sticky (tituloTop=0 contra
// headerBottom=63 em 1280px e 224 em 390px), sem scroll-padding-top.
describe('AUD-02 regressao 22/12: ancora nao esconde titulo sob o cabecalho', () => {
  it('html declara scroll-padding-top por faixa de largura', () => {
    const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
    expect(css).toContain('--ancora-topo: 76px;');
    expect(css).toContain('html { scroll-padding-top: var(--ancora-topo); }');
    expect(css).toContain('@media (max-width: 1023px) { :root { --ancora-topo: 116px; } }');
    expect(css).toContain('@media (max-width: 760px) { :root { --ancora-topo: 232px; } }');
    expect(css).toContain('@media (max-width: 480px) { :root { --ancora-topo: 296px; } }');
  });
});
