// validators.js — entrada não confiável (placa, valor digitado).
// Nenhuma função lança exceção com lixo: retorna null/false.

import { LIMITE_VALOR } from './calculo.js';

// Extrai o final da placa de qualquer formato: "ABC1D23", "ABC-1234",
// "abc1d23", ou só o dígito "3". Retorna '0'..'9' ou null.
export function finalDaPlaca(entrada) {
  if (typeof entrada !== 'string' && typeof entrada !== 'number') return null;
  const limpo = String(entrada).trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (/^\d$/.test(limpo)) return limpo;
  if (/^[A-Z]{3}\d[A-Z0-9]\d{2}$/.test(limpo)) return limpo.slice(-1); // Mercosul
  if (/^[A-Z]{3}\d{4}$/.test(limpo)) return limpo.slice(-1); // formato antigo
  return null;
}

export function placaValida(entrada) {
  if (typeof entrada !== 'string') return false;
  const limpo = entrada.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  return /^[A-Z]{3}\d[A-Z0-9]\d{2}$/.test(limpo) || /^[A-Z]{3}\d{4}$/.test(limpo);
}

// Parse de valor em pt-BR: "80.000", "80.000,50", "R$ 1.940", "1940.5".
// Rejeita negativo, vazio, texto e acima do teto de sanidade.
export function parseValor(entrada) {
  if (typeof entrada === 'number') {
    return Number.isFinite(entrada) && entrada > 0 && entrada <= LIMITE_VALOR ? entrada : null;
  }
  if (typeof entrada !== 'string') return null;
  let s = entrada.trim().replace(/^R\$\s*/i, '');
  if (/\s/.test(s)) return null; // espaço interno não é formato pt-BR válido
  if (!s || /[^\d.,]/.test(s) || /^[.,]/.test(s) || /[.,]$/.test(s)) return null;
  if (s.includes(',')) {
    // Vírgula é o decimal pt-BR; pontos são milhar em grupos de 3.
    const [inteiro, ...resto] = s.split(',');
    if (resto.length !== 1 || !/^\d+$/.test(resto[0])) return null;
    if (inteiro.includes('.') && !/^\d{1,3}(\.\d{3})+$/.test(inteiro)) return null;
    s = s.replace(/\./g, '').replace(',', '.');
    if ((s.match(/\./g) ?? []).length > 1) return null;
  } else if ((s.match(/\./g) ?? []).length > 1) {
    s = s.replace(/\./g, ''); // só milhares: 1.234.567
  } else if (/^\d+\.\d{3}$/.test(s)) {
    s = s.replace('.', ''); // 80.000 = oitenta mil, não oitenta
  }
  const valor = Number(s);
  if (!Number.isFinite(valor) || valor <= 0 || valor > LIMITE_VALOR) return null;
  return valor;
}

// Percentual digitado ("3", "3,5", "15%"): 0..90.
export function parsePercentual(entrada) {
  if (typeof entrada === 'number') {
    return Number.isFinite(entrada) && entrada >= 0 && entrada <= 90 ? entrada : null;
  }
  if (typeof entrada !== 'string') return null;
  const s = entrada.trim().replace(/%$/, '').replace(',', '.');
  if (!/^\d+(\.\d+)?$/.test(s)) return null;
  const valor = Number(s);
  return valor >= 0 && valor <= 90 ? valor : null;
}

export function textoSeguro(entrada, teto = 500) {
  if (typeof entrada !== 'string') return '';
  // Remove controles (exceto \n e \t) e corta no teto.
  return entrada.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').slice(0, teto);
}
