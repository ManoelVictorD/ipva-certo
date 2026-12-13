import { describe, expect, it } from 'vitest';
import {
  DATA_CONFERENCIA, ESTADOS_A_VERIFICAR, ESTADOS_CONFIRMADOS,
  buscarEstado, dataCotaUnica,
} from '../src/lib/dados.js';

describe('integridade da base de dados', () => {
  it('27 UFs no total, sem duplicar', () => {
    const todas = [...ESTADOS_CONFIRMADOS, ...ESTADOS_A_VERIFICAR].map((e) => e.uf);
    expect(todas).toHaveLength(27);
    expect(new Set(todas).size).toBe(27);
  });
  it('toda UF confirmada tem ato oficial e desconto', () => {
    for (const e of ESTADOS_CONFIRMADOS) {
      expect(e.ato, e.uf).toBeTruthy();
      expect(e.descontoVista, e.uf).toBeGreaterThan(0);
      expect(e.vencimentoTexto, e.uf).toBeTruthy();
      expect(e.canalOficial, e.uf).toBeTruthy();
    }
  });
  it('UF a verificar não carrega calendário nem desconto inventado', () => {
    for (const e of ESTADOS_A_VERIFICAR) {
      expect(e.diasPorFinal, e.uf).toBeUndefined();
      expect(e.descontoVista, e.uf).toBeUndefined();
      expect(e.canalOficial, e.uf).toBeTruthy();
    }
  });
  it('data de conferência registrada', () => {
    expect(DATA_CONFERENCIA).toBe('13/12/2026');
  });
});

describe('calendários confirmados (atos oficiais)', () => {
  it('SP: final 1 vence 11/01, final 0 vence 22/01, 3%', () => {
    const sp = buscarEstado('SP');
    expect(sp.descontoVista).toBe(3);
    expect(dataCotaUnica(sp, '1')).toBe('2027-01-11');
    expect(dataCotaUnica(sp, '0')).toBe('2027-01-22');
    expect(sp.aliquotas.passeio).toBe(4);
  });
  it('PR: 6%, finais 1-2 em 12/01, 9-0 em 18/01', () => {
    const pr = buscarEstado('pr');
    expect(pr.descontoVista).toBe(6);
    expect(dataCotaUnica(pr, '2')).toBe('2027-01-12');
    expect(dataCotaUnica(pr, '9')).toBe('2027-01-18');
  });
  it('MS: 15% até 28/12/2026', () => {
    expect(dataCotaUnica(buscarEstado('MS'), '5')).toBe('2026-12-28');
  });
  it('ES: 15% em abril, final 1 em 01/04', () => {
    const es = buscarEstado('ES');
    expect(es.descontoVista).toBe(15);
    expect(dataCotaUnica(es, '1')).toBe('2027-04-01');
  });
  it('DF: 22 a 26/02 por final', () => {
    expect(dataCotaUnica(buscarEstado('DF'), '7')).toBe('2027-02-25');
  });
  it('PB: final sem data exata confirmada retorna null (nunca inventa)', () => {
    expect(dataCotaUnica(buscarEstado('PB'), '5')).toBeNull();
    expect(dataCotaUnica(buscarEstado('PB'), '1')).toBe('2027-01-29');
  });
  it('MG está a verificar (calendário não publicado na conferência)', () => {
    const mg = buscarEstado('MG');
    expect(mg.confirmado).toBe(false);
    expect(dataCotaUnica(mg, '1')).toBeNull();
  });
  it('UF inexistente retorna null', () => {
    expect(buscarEstado('XX')).toBeNull();
    expect(buscarEstado(null)).toBeNull();
    expect(buscarEstado(42)).toBeNull();
  });
});
