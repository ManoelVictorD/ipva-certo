import { describe, expect, it } from 'vitest';
import {
  calcularIpva, datasParcelas, dividirParcelas, formatarBRL, formatarData,
  paraCentavos, simular, taxaEquivalenteMensal,
} from '../src/lib/calculo.js';

describe('calcularIpva', () => {
  it('SP: R$ 80 mil a 4% = R$ 3.200', () => {
    expect(calcularIpva(80000, 4)).toBe(320000);
  });
  it('PR: R$ 80 mil a 1,9% = R$ 1.520', () => {
    expect(calcularIpva(80000, 1.9)).toBe(152000);
  });
  it('rejeita lixo', () => {
    expect(calcularIpva(NaN, 4)).toBeNull();
    expect(calcularIpva(-1, 4)).toBeNull();
    expect(calcularIpva(80000, 99)).toBeNull();
    expect(calcularIpva('80000', 4)).toBeNull();
  });
});

describe('simular', () => {
  it('SP 3% à vista: 3200 -> 3104, economia 96', () => {
    const s = simular({ ipvaCentavos: 320000, descontoPct: 3, parcelas: 5 });
    expect(s.vistaCentavos).toBe(310400);
    expect(s.economiaCentavos).toBe(9600);
    expect(s.parcelasCentavos).toEqual([64000, 64000, 64000, 64000, 64000]);
  });
  it('PR 6% à vista: 1520 -> 1428,80', () => {
    const s = simular({ ipvaCentavos: 152000, descontoPct: 6, parcelas: 5 });
    expect(s.vistaCentavos).toBe(142880);
    expect(s.economiaCentavos).toBe(9120);
  });
  it('ES/MS 15%: economia proporcional', () => {
    const s = simular({ ipvaCentavos: 100000, descontoPct: 15, parcelas: 6 });
    expect(s.vistaCentavos).toBe(85000);
  });
  it('sem desconto: à vista = cheio, taxa 0', () => {
    const s = simular({ ipvaCentavos: 100000, descontoPct: 0, parcelas: 3 });
    expect(s.vistaCentavos).toBe(100000);
    expect(s.taxaEquivalentePctMes).toBe(0);
  });
  it('rejeita entrada inválida', () => {
    expect(simular()).toBeNull();
    expect(simular({ ipvaCentavos: 0, descontoPct: 3, parcelas: 5 })).toBeNull();
    expect(simular({ ipvaCentavos: 1.5, descontoPct: 3, parcelas: 5 })).toBeNull();
  });
  it('clampa desconto e parcelas absurdos', () => {
    const s = simular({ ipvaCentavos: 100000, descontoPct: 500, parcelas: 999 });
    expect(s.descontoPct).toBe(90);
    expect(s.parcelas).toBe(24);
  });
});

describe('dividirParcelas', () => {
  it('soma exata com resto na última', () => {
    const p = dividirParcelas(100001, 3);
    expect(p.reduce((a, b) => a + b, 0)).toBe(100001);
    expect(p[2]).toBeGreaterThanOrEqual(p[0]);
  });
  it('1 parcela = total', () => {
    expect(dividirParcelas(12345, 1)).toEqual([12345]);
  });
  it('rejeita n inválido', () => {
    expect(dividirParcelas(1000, 0)).toBeNull();
    expect(dividirParcelas(1000, 25)).toBeNull();
  });
});

describe('taxaEquivalenteMensal', () => {
  it('SP 3% em 5x equivale a ~1,5% ao mês', () => {
    const taxa = taxaEquivalenteMensal(310400, [64000, 64000, 64000, 64000, 64000]);
    expect(taxa).toBeGreaterThan(1.2);
    expect(taxa).toBeLessThan(1.9);
  });
  it('desconto maior = taxa maior', () => {
    const t3 = taxaEquivalenteMensal(97000, dividirParcelas(100000, 5));
    const t15 = taxaEquivalenteMensal(85000, dividirParcelas(100000, 5));
    expect(t15).toBeGreaterThan(t3);
  });
  it('null sem parcelas suficientes', () => {
    expect(taxaEquivalenteMensal(1000, [1000])).toBeNull();
    expect(taxaEquivalenteMensal(0, [1, 2])).toBeNull();
  });
});

describe('datasParcelas', () => {
  it('mesmo dia nos meses seguintes', () => {
    expect(datasParcelas('2027-01-11', 3)).toEqual(['2027-01-11', '2027-02-11', '2027-03-11']);
  });
  it('ajusta fim de semana para segunda', () => {
    // 13/02/2027 é sábado -> 15/02 segunda
    expect(datasParcelas('2027-01-13', 2)).toEqual(['2027-01-13', '2027-02-15']);
  });
  it('lixo retorna vazio', () => {
    expect(datasParcelas('x', 3)).toEqual([]);
    expect(datasParcelas('2027-01-11', 0)).toEqual([]);
  });
});

describe('formatação', () => {
  it('formatarBRL pt-BR', () => {
    expect(formatarBRL(310400)).toBe('R$ 3.104,00');
    expect(formatarBRL(5)).toBe('R$ 0,05');
    expect(formatarBRL(NaN)).toBe('—');
  });
  it('formatarData', () => {
    expect(formatarData('2027-01-11')).toBe('11/01/2027');
    expect(formatarData('lixo')).toBe('—');
  });
  it('paraCentavos', () => {
    expect(paraCentavos(19.999)).toBe(2000);
    expect(paraCentavos(-1)).toBeNull();
  });
});
