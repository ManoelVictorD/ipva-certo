// Elevação onda 9 (16/12/2026): guarda anti-innerHTML dinâmico,
// anti-monolito de UI (>800 linhas) e frescor de dados quando aplicável.
// Pausa de design 10:26: nenhum arquivo de interface alterado nesta onda.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const SRC = join(process.cwd(), "src");

function arquivos(dir) {
  const out = [];
  for (const nome of readdirSync(dir)) {
    const caminho = join(dir, nome);
    if (statSync(caminho).isDirectory()) out.push(...arquivos(caminho));
    else if (/\.(js|mjs|ts|tsx|jsx|html)$/.test(nome) && !/\.test\./.test(nome)) out.push(caminho);
  }
  return out;
}

describe("elevação — innerHTML seguro e monolito de UI", () => {
  it("nenhum innerHTML/outerHTML/document.write/dangerouslySetInnerHTML em src", () => {
    for (const arquivo of arquivos(SRC)) {
      const codigo = readFileSync(arquivo, "utf8")
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .replace(/^\s*\/\/.*$/gm, "");
      expect(codigo, arquivo).not.toMatch(/\.(innerHTML|outerHTML)\s*\+?=/);
      expect(codigo, arquivo).not.toMatch(/document\.write\s*\(/);
      expect(codigo, arquivo).not.toContain("dangerouslySetInnerHTML");
    }
  });

  it("nenhum arquivo de código de UI acima de 800 linhas", () => {
    for (const arquivo of arquivos(SRC)) {
      const linhas = readFileSync(arquivo, "utf8").split("\n").length;
      expect(linhas, arquivo).toBeLessThanOrEqual(800);
    }
  });

  it("frescor: DATA_CONFERENCIA dentro de 180 dias e não futura", () => {
    const dados = readFileSync(join(process.cwd(), "src/lib/dados.js"), "utf8");
    const m = dados.match(/DATA_CONFERENCIA = '(\d{2})\/(\d{2})\/(\d{4})'/);
    expect(m, "DATA_CONFERENCIA presente").not.toBeNull();
    const conferencia = Date.UTC(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
    const idadeDias = (Date.now() - conferencia) / 86_400_000;
    expect(idadeDias).toBeGreaterThanOrEqual(-1);
    expect(idadeDias).toBeLessThanOrEqual(180);
  });
});
