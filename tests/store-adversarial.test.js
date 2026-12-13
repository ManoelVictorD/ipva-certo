import { describe, expect, it } from 'vitest';
import { simular } from '../src/lib/calculo.js';
import { analisarMensagem } from '../src/lib/golpe.js';
import { exportarJSON, importarJSON, normalizarSimulacao } from '../src/lib/store.js';
import { finalDaPlaca, parseValor } from '../src/lib/validators.js';

describe('store', () => {
  it('normaliza simulação válida', () => {
    const s = normalizarSimulacao({ uf: 'sp', final: '1', ipvaCentavos: 320000, descontoPct: 3, parcelas: 5 });
    expect(s.uf).toBe('SP');
    expect(s.final).toBe('1');
  });
  it('rejeita campo adulterado', () => {
    expect(normalizarSimulacao({ uf: '<script>', final: '1', ipvaCentavos: 100 })).toBeNull();
    expect(normalizarSimulacao({ uf: 'SP', final: 'x', ipvaCentavos: 100 })).toBeNull();
    expect(normalizarSimulacao({ uf: 'SP', final: '1', ipvaCentavos: -5 })).toBeNull();
    expect(normalizarSimulacao(null)).toBeNull();
    expect(normalizarSimulacao([1, 2])).toBeNull();
  });
  it('clampa desconto/parcelas importados', () => {
    const s = normalizarSimulacao({ uf: 'SP', final: '1', ipvaCentavos: 100, descontoPct: 9999, parcelas: 9999 });
    expect(s.descontoPct).toBe(90);
    expect(s.parcelas).toBe(24);
  });
  it('exportar/importar ida e volta', () => {
    const itens = [{ id: 'sim-1', uf: 'PR', final: '9', ipvaCentavos: 152000, descontoPct: 6, parcelas: 5, criadaEm: '2026-12-13T00:00:00.000Z' }];
    const volta = importarJSON(exportarJSON(itens));
    expect(volta).toHaveLength(1);
    expect(volta[0].uf).toBe('PR');
  });
  it('importação hostil não quebra', () => {
    expect(importarJSON('não é json')).toEqual([]);
    expect(importarJSON('{"simulacoes":"x"}')).toEqual([]);
    expect(importarJSON('x'.repeat(300000))).toEqual([]);
    expect(importarJSON(null)).toEqual([]);
  });
});

describe('adversarial', () => {
  it('XSS em placa/valor não vira número', () => {
    expect(finalDaPlaca('"><img src=x onerror=alert(1)>')).toBeNull();
    expect(parseValor('1e999')).toBeNull();
    expect(parseValor('Infinity')).toBeNull();
  });
  it('mensagem gigante é cortada sem travar', () => {
    const r = analisarMensagem('a'.repeat(100000));
    expect(r.nivel).toBe('sem-sinal');
  });
  it('simulação com extremos não estoura', () => {
    const s = simular({ ipvaCentavos: 10000000000, descontoPct: 90, parcelas: 24 });
    expect(s.vistaCentavos).toBeGreaterThan(0);
    expect(s.parcelasCentavos.reduce((a, b) => a + b, 0)).toBe(10000000000);
  });
});

// Auditoria 13/12: regressão V1
describe('auditoria 13/12 store', () => {
  it('UF inexistente e valor absurdo são rejeitados', () => {
    expect(normalizarSimulacao({ uf: 'XX', final: '1', ipvaCentavos: 1000 })).toBeNull();
    expect(normalizarSimulacao({ uf: 'SP', final: '1', ipvaCentavos: 9007199254740991 })).toBeNull();
    expect(normalizarSimulacao({ uf: 'SP', final: '1', ipvaCentavos: 1000 })).not.toBeNull();
  });
});
