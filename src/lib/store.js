// store.js — simulações salvas no aparelho (localStorage).
// Nada sai do navegador. Importação/exportação em JSON com validação
// estrita: arquivo adulterado não injeta campo nem quebra o app.

import { buscarEstado } from './dados.js';
import { LIMITE_VALOR } from './calculo.js';

const CHAVE = 'ipva-certo:v1';
const MAX_ITENS = 50;

function storage() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

export function normalizarSimulacao(bruta) {
  if (!bruta || typeof bruta !== 'object' || Array.isArray(bruta)) return null;
  const uf = typeof bruta.uf === 'string' ? bruta.uf.trim().toUpperCase() : '';
  if (!/^[A-Z]{2}$/.test(uf) || !buscarEstado(uf)) return null;
  const final = typeof bruta.final === 'string' && /^[0-9]$/.test(bruta.final) ? bruta.final : null;
  const ipvaCentavos = Number.isInteger(bruta.ipvaCentavos) && bruta.ipvaCentavos > 0
    && bruta.ipvaCentavos <= LIMITE_VALOR * 100
    ? bruta.ipvaCentavos : null;
  if (final === null || ipvaCentavos === null) return null;
  const descontoPct = Number.isFinite(bruta.descontoPct)
    ? Math.min(90, Math.max(0, bruta.descontoPct)) : 0;
  const parcelas = Number.isInteger(bruta.parcelas)
    ? Math.min(24, Math.max(1, bruta.parcelas)) : 1;
  const id = typeof bruta.id === 'string' && /^[\w-]{1,64}$/.test(bruta.id)
    ? bruta.id : `sim-${Date.now().toString(36)}`;
  const criadaEm = typeof bruta.criadaEm === 'string' && !Number.isNaN(Date.parse(bruta.criadaEm))
    ? bruta.criadaEm : new Date().toISOString();
  return { id, uf, final, ipvaCentavos, descontoPct, parcelas, criadaEm };
}

export function carregar() {
  const s = storage();
  if (!s) return [];
  try {
    const bruto = JSON.parse(s.getItem(CHAVE) ?? '[]');
    if (!Array.isArray(bruto)) return [];
    return bruto.map(normalizarSimulacao).filter(Boolean).slice(0, MAX_ITENS);
  } catch {
    return [];
  }
}

export function salvar(itens) {
  const s = storage();
  if (!s) return { ok: false, motivo: 'Armazenamento local indisponível neste navegador.' };
  try {
    const limpos = (Array.isArray(itens) ? itens : [])
      .map(normalizarSimulacao).filter(Boolean).slice(0, MAX_ITENS);
    s.setItem(CHAVE, JSON.stringify(limpos));
    return { ok: true, itens: limpos };
  } catch {
    return { ok: false, motivo: 'Não foi possível salvar no aparelho (armazenamento cheio ou bloqueado).' };
  }
}

export function exportarJSON(itens) {
  const limpos = (Array.isArray(itens) ? itens : []).map(normalizarSimulacao).filter(Boolean);
  return JSON.stringify({ app: 'ipva-certo', versao: 1, simulacoes: limpos }, null, 2);
}

export function importarJSON(texto) {
  if (typeof texto !== 'string' || texto.length > 200_000) return [];
  try {
    const bruto = JSON.parse(texto);
    const lista = Array.isArray(bruto) ? bruto : bruto?.simulacoes;
    if (!Array.isArray(lista)) return [];
    return lista.map(normalizarSimulacao).filter(Boolean).slice(0, MAX_ITENS);
  } catch {
    return [];
  }
}
