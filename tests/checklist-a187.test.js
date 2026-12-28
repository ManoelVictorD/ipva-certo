// ESP-14 QA (A187, 28/12/2026): teste baseado em lista de verificação,
// ISTQB CTFL v4.0, seção 4.4.3. Regra central: cota única do IPVA.
// Lista: desconto de 3 por cento; desconto de 15 por cento; economia em
// centavos; soma das parcelas igual ao imposto cheio; desconto zero sem
// taxa equivalente; entrada inválida recusada.
// Cobertura declarada: 6 itens da lista, todos exercitados abaixo.
import { describe, expect, it } from 'vitest';
import { simular } from '../src/lib/calculo.js';

describe('lista de verificação da cota única', () => {
  it('desconto de 3 por cento sobre 3200 reais', () => {
    const s = simular({ ipvaCentavos: 320000, descontoPct: 3, parcelas: 5 });
    expect(s.vistaCentavos).toBe(310400);
    expect(s.economiaCentavos).toBe(9600);
  });
  it('desconto de 15 por cento é proporcional', () => {
    expect(simular({ ipvaCentavos: 100000, descontoPct: 15, parcelas: 6 }).vistaCentavos).toBe(85000);
  });
  it('parcelas somam o imposto cheio', () => {
    const s = simular({ ipvaCentavos: 100001, descontoPct: 10, parcelas: 3 });
    expect(s.parcelasCentavos.reduce((a, b) => a + b, 0)).toBe(100001);
  });
  it('desconto zero não inventa taxa equivalente', () => {
    const s = simular({ ipvaCentavos: 100000, descontoPct: 0, parcelas: 3 });
    expect(s.vistaCentavos).toBe(100000);
    expect(s.taxaEquivalentePctMes).toBe(0);
  });
  it('entrada inválida é recusada', () => {
    expect(simular({ ipvaCentavos: 0, descontoPct: 3, parcelas: 5 })).toBeNull();
  });
});
