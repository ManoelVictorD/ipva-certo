import { describe, expect, it } from 'vitest';
import { analisarMensagem } from '../src/lib/golpe.js';
import { finalDaPlaca, parsePercentual, parseValor, placaValida, textoSeguro } from '../src/lib/validators.js';

describe('finalDaPlaca', () => {
  it('Mercosul e formato antigo', () => {
    expect(finalDaPlaca('ABC1D23')).toBe('3');
    expect(finalDaPlaca('abc-1234')).toBe('4');
    expect(finalDaPlaca('XYZ9A80')).toBe('0');
  });
  it('só o dígito', () => {
    expect(finalDaPlaca('7')).toBe('7');
    expect(finalDaPlaca(7)).toBe('7');
  });
  it('lixo retorna null', () => {
    expect(finalDaPlaca('')).toBeNull();
    expect(finalDaPlaca('AB1')).toBeNull();
    expect(finalDaPlaca(null)).toBeNull();
    expect(finalDaPlaca({})).toBeNull();
    expect(finalDaPlaca('<script>alert(1)</script>')).toBeNull();
  });
  it('placaValida', () => {
    expect(placaValida('ABC1D23')).toBe(true);
    expect(placaValida('ABC1234')).toBe(true);
    expect(placaValida('1234ABC')).toBe(false);
  });
});

describe('parseValor pt-BR', () => {
  it('formatos comuns', () => {
    expect(parseValor('80.000')).toBe(80000);
    expect(parseValor('80.000,50')).toBe(80000.5);
    expect(parseValor('R$ 1.940')).toBe(1940);
    expect(parseValor('1940')).toBe(1940);
    expect(parseValor('1.234.567,89')).toBe(1234567.89);
  });
  it('rejeita lixo e abuso', () => {
    expect(parseValor('')).toBeNull();
    expect(parseValor('-100')).toBeNull();
    expect(parseValor('abc')).toBeNull();
    expect(parseValor('999999999999')).toBeNull();
    expect(parseValor(null)).toBeNull();
    expect(parseValor('1,2,3')).toBeNull();
  });
});

describe('parsePercentual', () => {
  it('aceita vírgula e %', () => {
    expect(parsePercentual('3,5')).toBe(3.5);
    expect(parsePercentual('15%')).toBe(15);
    expect(parsePercentual('0')).toBe(0);
  });
  it('rejeita fora da faixa', () => {
    expect(parsePercentual('91')).toBeNull();
    expect(parsePercentual('-3')).toBeNull();
    expect(parsePercentual('x')).toBeNull();
  });
});

describe('analisarMensagem (boleto falso)', () => {
  it('golpe clássico: não pague', () => {
    const r = analisarMensagem('URGENTE: seu IPVA 2027 vence hoje! 40% de desconto pelo link bit.ly/ipva2027, QR Code Pix. Última chance!');
    expect(r.nivel).toBe('nao-pague');
    expect(r.risco).toBeGreaterThanOrEqual(50);
    expect(r.sinais.length).toBeGreaterThanOrEqual(3);
  });
  it('link sozinho já é suspeito', () => {
    const r = analisarMensagem('Consulte seu IPVA em https://exemplo.com/pagar');
    expect(r.nivel).toBe('suspeito');
  });
  it('texto neutro não acusa — mas não absolve', () => {
    const r = analisarMensagem('Lembrete: o IPVA do carro vence em janeiro.');
    expect(r.nivel).toBe('sem-sinal');
    expect(r.veredito).toContain('não prova');
  });
  it('vazio e lixo', () => {
    expect(analisarMensagem('').nivel).toBe('vazio');
    expect(analisarMensagem(null).nivel).toBe('vazio');
    expect(analisarMensagem(42).nivel).toBe('vazio');
  });
  it('desconto oficial de 15% não dispara o sinal de absurdo', () => {
    const r = analisarMensagem('IPVA com 15% de desconto na cota única, confira na Sefaz.');
    expect(r.sinais.find((s) => s.id === 'desconto-absurdo')).toBeUndefined();
  });
});

describe('textoSeguro', () => {
  it('corta e limpa controles', () => {
    expect(textoSeguro('a\u0000b')).toBe('ab');
    expect(textoSeguro('x'.repeat(900)).length).toBe(500);
    expect(textoSeguro(null)).toBe('');
  });
});
