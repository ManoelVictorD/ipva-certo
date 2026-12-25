// Profundidade (auditoria 13/12, frente 3): fronteiras de cálculo/datas,
// integridade dos calendários, sinais do golpe um a um, parsers nas bordas
// e store com localStorage real (fake) incluindo falha de escrita.
import { describe, it, expect, afterEach } from 'vitest';
import {
  calcularIpva, dividirParcelas, taxaEquivalenteMensal, simular,
  datasParcelas, formatarBRL, formatarData, paraCentavos, LIMITE_VALOR,
} from '../src/lib/calculo.js';
import {
  ESTADOS_CONFIRMADOS, ESTADOS_A_VERIFICAR, buscarEstado, dataCotaUnica, parcelasMaxPara,
} from '../src/lib/dados.js';
import { finalDaPlaca, placaValida, parseValor, parsePercentual, textoSeguro } from '../src/lib/validators.js';
import { analisarMensagem, CHECKLIST_GUIA_OFICIAL } from '../src/lib/golpe.js';
import { carregar, salvar, importarJSON, exportarJSON, normalizarSimulacao } from '../src/lib/store.js';

describe('calculo — fronteiras', () => {
  it('alíquota 0 e 20 valem; acima de 20 e valor no teto', () => {
    expect(calcularIpva(80000, 0)).toBe(0);
    expect(calcularIpva(80000, 20)).toBe(1600000);
    expect(calcularIpva(80000, 20.01)).toBeNull();
    expect(calcularIpva(LIMITE_VALOR, 4)).toBe(LIMITE_VALOR * 4);
    expect(calcularIpva(LIMITE_VALOR + 1, 4)).toBeNull();
    expect(calcularIpva(0, 4)).toBeNull();
    expect(calcularIpva(Infinity, 4)).toBeNull();
  });
  it('paraCentavos arredonda e rejeita negativo/infinito', () => {
    expect(paraCentavos(0)).toBe(0);
    expect(paraCentavos(0.004)).toBe(0);
    expect(paraCentavos(0.005)).toBe(1);
    expect(paraCentavos(Infinity)).toBeNull();
    expect(paraCentavos('10')).toBeNull();
  });
  it('formatarBRL negativo/milhões e formatarData lixo', () => {
    expect(formatarBRL(-310400)).toBe('-R$ 3.104,00');
    expect(formatarBRL(123456789)).toBe('R$ 1.234.567,89');
    expect(formatarBRL(Infinity)).toBe('-');
    expect(formatarData(null)).toBe('-');
    expect(formatarData('11/01/2027')).toBe('-');
  });
  it('dividirParcelas: total menor que n, zero e 24 parcelas somam exato', () => {
    expect(dividirParcelas(2, 5)).toEqual([0, 0, 0, 0, 2]);
    expect(dividirParcelas(0, 3)).toEqual([0, 0, 0]);
    const p = dividirParcelas(100003, 24);
    expect(p).toHaveLength(24);
    expect(p.reduce((a, b) => a + b, 0)).toBe(100003);
    expect(dividirParcelas(-1, 3)).toBeNull();
    expect(dividirParcelas(100.5, 3)).toBeNull();
    expect(dividirParcelas(100, 2.5)).toBeNull();
  });
  it('taxa equivalente: total igual/menor que à vista é 0; impossível é null', () => {
    expect(taxaEquivalenteMensal(100000, [50000, 50000])).toBe(0);
    expect(taxaEquivalenteMensal(100000, [40000, 40000])).toBe(0);
    // 1ª parcela sozinha já passa do à vista: nem 100% a.m. fecha a conta
    expect(taxaEquivalenteMensal(1000, [5000, 5000])).toBeNull();
    expect(taxaEquivalenteMensal(1000, 'x')).toBeNull();
    expect(taxaEquivalenteMensal(NaN, [1, 2])).toBeNull();
  });
  it('simular: vereditos por cenário e desconto no teto', () => {
    expect(simular({ ipvaCentavos: 100000, descontoPct: 3, parcelas: 1 }).veredito).toContain('cota única');
    expect(simular({ ipvaCentavos: 100000, descontoPct: 0, parcelas: 5 }).veredito).toContain('Sem desconto');
    const s = simular({ ipvaCentavos: 100000, descontoPct: 90, parcelas: 5 });
    expect(s.vistaCentavos).toBe(10000);
    expect(s.economiaCentavos).toBe(90000);
    expect(s.taxaEquivalentePctMes).toBeNull(); // 1ª parcela já passa do à vista
    expect(s.veredito).toContain('Compare o desconto');
    const neg = simular({ ipvaCentavos: 100000, descontoPct: -5, parcelas: 0 });
    expect(neg.descontoPct).toBe(0);
    expect(neg.parcelas).toBe(1);
  });
  it('datasParcelas: dia 31 encurta em fevereiro, bissexto e virada de ano', () => {
    // 31/01/2027 e 28/02/2027 são domingos: encurta p/ fevereiro e anda p/ segunda
    expect(datasParcelas('2027-01-31', 3)).toEqual(['2027-02-01', '2027-03-01', '2027-03-31']);
    for (const d of datasParcelas('2027-01-31', 12)) {
      const dia = new Date(`${d}T00:00:00Z`).getUTCDay();
      expect([0, 6]).not.toContain(dia);
    }
    expect(datasParcelas('2027-12-15', 3)).toEqual(['2027-12-15', '2028-01-17', '2028-02-15']);
    expect(datasParcelas('2027-01-11', 25)).toEqual([]);
    expect(datasParcelas('2027-01-11', 2.5)).toEqual([]);
    expect(datasParcelas(null, 3)).toEqual([]);
  });
});

describe('dados — integridade dos calendários', () => {
  it('buscarEstado normaliza caixa/espaço e rejeita tipo errado', () => {
    expect(buscarEstado(' sp ')?.uf).toBe('SP');
    expect(buscarEstado('mg')?.confirmado).toBe(false);
    expect(buscarEstado(null)).toBeNull();
    expect(buscarEstado(42)).toBeNull();
    expect(buscarEstado('')).toBeNull();
    expect(buscarEstado('SPX')).toBeNull();
  });
  it('confirmado tem desconto plausível, parcelas e datas ISO no ciclo 2027', () => {
    for (const e of ESTADOS_CONFIRMADOS) {
      expect(e.descontoVista, e.uf).toBeGreaterThan(0);
      expect(e.descontoVista, e.uf).toBeLessThanOrEqual(15);
      expect(e.ato.length, e.uf).toBeGreaterThan(5);
      expect(e.canalOficial.length, e.uf).toBeGreaterThan(5);
      const datas = [...Object.values(e.diasPorFinal ?? {}), e.dataCotaUnica].filter(Boolean);
      for (const d of datas) {
        expect(d, e.uf).toMatch(/^202[67]-\d{2}-\d{2}$/);
        expect(Number.isNaN(Date.parse(d)), `${e.uf} ${d}`).toBe(false);
      }
      for (const a of Object.values(e.aliquotas)) {
        if (a !== null) { expect(a).toBeGreaterThan(0); expect(a).toBeLessThanOrEqual(20); }
      }
    }
  });
  it('a verificar não inventa desconto/calendário e tem canal oficial', () => {
    for (const e of ESTADOS_A_VERIFICAR) {
      expect(e.descontoVista).toBeUndefined();
      expect(e.diasPorFinal).toBeUndefined();
      expect(e.canalOficial.length).toBeGreaterThan(5);
    }
    expect(ESTADOS_CONFIRMADOS.length + ESTADOS_A_VERIFICAR.length).toBe(27);
  });
  it('dataCotaUnica e parcelasMaxPara nas bordas', () => {
    const sp = buscarEstado('SP'); const go = buscarEstado('GO');
    const se = buscarEstado('SE'); const mg = buscarEstado('MG');
    expect(dataCotaUnica(sp, '1')).toBe('2027-01-11');
    expect(dataCotaUnica(sp, 1)).toBe('2027-01-11');
    expect(dataCotaUnica(sp, 'x')).toBeNull();
    expect(dataCotaUnica(mg, '1')).toBeNull();
    expect(dataCotaUnica(null, '1')).toBeNull();
    expect(parcelasMaxPara(go, '1')).toBe(9);
    expect(parcelasMaxPara(go, '5')).toBe(10);
    expect(parcelasMaxPara(se, '1')).toBeNull(); // parcelamento não confirmado
    expect(parcelasMaxPara(mg, '1')).toBeNull();
    expect(parcelasMaxPara(null, '1')).toBeNull();
  });
});

describe('validators — bordas', () => {
  it('placa: formatos, caixa, separadores e comprimentos errados', () => {
    expect(finalDaPlaca('abc-1d23')).toBe('3');
    expect(finalDaPlaca(' ABC1234 ')).toBe('4');
    expect(finalDaPlaca(7)).toBe('7');
    expect(finalDaPlaca('ABC123')).toBeNull();
    expect(finalDaPlaca('ABC12345')).toBeNull();
    expect(finalDaPlaca('AB1D234')).toBeNull();
    expect(finalDaPlaca(null)).toBeNull();
    expect(placaValida('ABC1D23')).toBe(true);
    expect(placaValida('3')).toBe(false);
    expect(placaValida(123)).toBe(false);
  });
  it('parseValor: milhar composto, centavos e teto', () => {
    expect(parseValor('1.234.567,89')).toBe(1234567.89);
    expect(parseValor('0,01')).toBe(0.01);
    expect(parseValor('0')).toBeNull();
    expect(parseValor('0,00')).toBeNull();
    expect(parseValor(String(LIMITE_VALOR))).toBe(LIMITE_VALOR);
    expect(parseValor(String(LIMITE_VALOR + 1))).toBeNull();
    expect(parseValor('80 000')).toBeNull(); // espaço interno não é formato
    expect(parseValor('1.23.4,56')).toBeNull();
    expect(parseValor(-5)).toBeNull();
    expect(parseValor(NaN)).toBeNull();
  });
  it('parsePercentual: fronteiras 0 e 90', () => {
    expect(parsePercentual('0')).toBe(0);
    expect(parsePercentual('90,0%')).toBe(90);
    expect(parsePercentual('90,1')).toBeNull();
    expect(parsePercentual('-1')).toBeNull();
    expect(parsePercentual('')).toBeNull();
    expect(parsePercentual(90)).toBe(90);
    expect(parsePercentual(91)).toBeNull();
  });
  it('textoSeguro mantém quebra de linha/tab e corta no teto', () => {
    expect(textoSeguro('a\nb\tc\u0000d')).toBe('a\nb\tcd');
    expect(textoSeguro('x'.repeat(600))).toHaveLength(500);
    expect(textoSeguro('abc', 0)).toBe('');
    expect(textoSeguro(42)).toBe('');
  });
});

describe('golpe — sinais um a um e fronteiras de nível', () => {
  const ids = (t) => analisarMensagem(t).sinais.map((s) => s.id);
  it('cada sinal clássico dispara isolado', () => {
    expect(ids('acesse bit.ly/xyz para ver')).toContain('encurtador');
    expect(ids('última chance, vence hoje')).toContain('urgencia');
    expect(ids('50% de desconto no IPVA')).toContain('desconto-absurdo');
    expect(ids('vinte por cento de desconto')).toContain('desconto-absurdo');
    expect(ids('pague pela chave pix abaixo')).toContain('pix-chave');
    expect(ids('segue o boleto em anexo')).toContain('boleto-anexo');
    expect(ids('confirme seus dados e a senha')).toContain('dados-pessoais');
  });
  it('desconto oficial de 15% e 19% não disparam; 20% dispara', () => {
    expect(ids('desconto de 15% à vista')).not.toContain('desconto-absurdo');
    expect(ids('19% de desconto')).not.toContain('desconto-absurdo');
    expect(ids('20% de desconto')).toContain('desconto-absurdo');
  });
  it('nível nas fronteiras: urgência sozinha é suspeito; link+urgência é não pague', () => {
    expect(analisarMensagem('pague hoje').nivel).toBe('suspeito');
    expect(analisarMensagem('pague hoje em sefaz-falsa.com').nivel).toBe('nao-pague');
    const tudo = analisarMensagem('urgente: 90% de desconto, chave pix, senha, bit.ly/x, boleto em anexo, pague hoje https://x.com');
    expect(tudo.risco).toBe(100); // teto, não soma infinita
    expect(tudo.nivel).toBe('nao-pague');
  });
  it('entrada não-texto e checklist oficial íntegro', () => {
    expect(analisarMensagem(null).nivel).toBe('vazio');
    expect(analisarMensagem(42).nivel).toBe('vazio');
    expect(analisarMensagem('   ').nivel).toBe('vazio');
    expect(CHECKLIST_GUIA_OFICIAL.length).toBeGreaterThanOrEqual(5);
    expect(CHECKLIST_GUIA_OFICIAL.join(' ')).toContain('recebedor');
  });
});

describe('store — localStorage e importação', () => {
  afterEach(() => { delete globalThis.localStorage; });
  const valida = { id: 'sim-1', uf: 'SP', final: '1', ipvaCentavos: 320000, descontoPct: 3, parcelas: 5, criadaEm: '2026-12-13T00:00:00.000Z' };
  it('salvar/carregar ida e volta; corrompido volta vazio', () => {
    const memoria = new Map();
    globalThis.localStorage = {
      getItem: (k) => memoria.get(k) ?? null,
      setItem: (k, v) => memoria.set(k, v),
    };
    expect(salvar([valida]).ok).toBe(true);
    expect(carregar()).toHaveLength(1);
    expect(carregar()[0].uf).toBe('SP');
    memoria.set('ipva-certo:v1', '{quebrado');
    expect(carregar()).toEqual([]);
    memoria.set('ipva-certo:v1', '{"nao":"lista"}');
    expect(carregar()).toEqual([]);
  });
  it('falha de escrita (cheio/bloqueado) reporta sem lançar; sem storage também', () => {
    globalThis.localStorage = {
      getItem: () => null,
      setItem: () => { throw new Error('QuotaExceeded'); },
    };
    const r = salvar([valida]);
    expect(r.ok).toBe(false);
    expect(r.motivo).toContain('salvar');
    delete globalThis.localStorage;
    expect(salvar([valida]).ok).toBe(false);
    expect(carregar()).toEqual([]);
  });
  it('importação corta em 50 e filtra inválidos; exportação idem', () => {
    const muitas = Array.from({ length: 80 }, (_, i) => ({ ...valida, id: `sim-${i}` }));
    expect(importarJSON(JSON.stringify(muitas))).toHaveLength(50);
    expect(importarJSON(JSON.stringify([valida, { uf: 'XX' }, null, 'x']))).toHaveLength(1);
    expect(JSON.parse(exportarJSON([valida, null])).simulacoes).toHaveLength(1);
    expect(JSON.parse(exportarJSON('lixo')).simulacoes).toEqual([]);
  });
  it('normalizar regenera id/criadaEm inválidos e rejeita final numérico', () => {
    const s = normalizarSimulacao({ ...valida, id: '<script>', criadaEm: 'ontem' });
    expect(s.id).toMatch(/^sim-/);
    expect(Number.isNaN(Date.parse(s.criadaEm))).toBe(false);
    expect(normalizarSimulacao({ ...valida, final: 1 })).toBeNull();
    expect(normalizarSimulacao({ ...valida, ipvaCentavos: 0 })).toBeNull();
    expect(normalizarSimulacao('texto')).toBeNull();
  });
});
