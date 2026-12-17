// calculo.js — matemática do simulador (funções puras, sem DOM).
//
// Tudo em centavos inteiros onde o valor é dinheiro, para não acumular
// erro de ponto flutuante em parcela. A "taxa equivalente" de abrir mão
// do desconto é a taxa mensal que iguala o valor presente das parcelas
// ao valor à vista com desconto — é o custo efetivo de parcelar.

export const LIMITE_VALOR = 100_000_000; // R$ 100 milhões: teto sanidade

export function paraCentavos(reais) {
  if (!Number.isFinite(reais) || reais < 0) return null;
  return Math.round(reais * 100);
}

export function formatarBRL(centavos) {
  if (!Number.isFinite(centavos)) return '—';
  const negativo = centavos < 0;
  const abs = Math.abs(Math.round(centavos));
  const reais = Math.floor(abs / 100);
  const cent = abs % 100;
  const reaisFmt = String(reais).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${negativo ? '-' : ''}R$ ${reaisFmt},${String(cent).padStart(2, '0')}`;
}

export function formatarData(iso) {
  if (typeof iso !== 'string') return '—';
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return '—';
  return `${m[3]}/${m[2]}/${m[1]}`;
}

// IPVA cheio a partir do valor venal e da alíquota (%).
export function calcularIpva(valorVenalReais, aliquotaPct) {
  if (!Number.isFinite(valorVenalReais) || !Number.isFinite(aliquotaPct)) return null;
  if (valorVenalReais <= 0 || valorVenalReais > LIMITE_VALOR) return null;
  if (aliquotaPct < 0 || aliquotaPct > 20) return null;
  return paraCentavos((valorVenalReais * aliquotaPct) / 100);
}

// Divide em n parcelas iguais; o resto de centavos vai para a última,
// como nas guias oficiais (soma das parcelas = total exato).
export function dividirParcelas(totalCentavos, n) {
  if (!Number.isInteger(totalCentavos) || totalCentavos < 0) return null;
  if (!Number.isInteger(n) || n < 1 || n > 24) return null;
  const base = Math.floor(totalCentavos / n);
  const resto = totalCentavos - base * n;
  return Array.from({ length: n }, (_, i) => (i === n - 1 ? base + resto : base));
}

// Taxa mensal equivalente de parcelar em vez de pagar à vista com
// desconto. Fluxo: à vista paga V0 hoje (na data da cota única);
// parcelado paga P no mês 0, 1, ..., n-1 (a 1ª parcela vence junto
// com a cota única na maioria dos calendários). Resolve por bisseção
// V0 = soma(P / (1+i)^k). Retorna a taxa em % ao mês ou null quando
// não há desconto/parcela que justifique a conta.
export function taxaEquivalenteMensal(vistaCentavos, parcelasCentavos) {
  if (!Number.isFinite(vistaCentavos) || vistaCentavos <= 0) return null;
  if (!Array.isArray(parcelasCentavos) || parcelasCentavos.length < 2) return null;
  const total = parcelasCentavos.reduce((s, p) => s + p, 0);
  if (total <= vistaCentavos) return 0;
  const vp = (i) => parcelasCentavos.reduce((s, p, k) => s + p / (1 + i) ** k, 0);
  let lo = 0;
  let hi = 1; // 100% ao mês: teto absurdo, só para fechar a bisseção
  if (vp(hi) > vistaCentavos) return null;
  for (let iter = 0; iter < 80; iter += 1) {
    const meio = (lo + hi) / 2;
    if (vp(meio) > vistaCentavos) lo = meio;
    else hi = meio;
  }
  return ((lo + hi) / 2) * 100;
}

// Simulação completa. Entrada já validada pela camada de interface,
// mas a função se defende de qualquer lixo (fuzz A46).
/** @param {{ipvaCentavos?: number, descontoPct?: number, parcelas?: number}} [entrada] */
export function simular({ ipvaCentavos, descontoPct, parcelas } = {}) {
  if (!Number.isInteger(ipvaCentavos) || ipvaCentavos <= 0) return null;
  if (ipvaCentavos > LIMITE_VALOR * 100) return null;
  const desconto = Number.isFinite(descontoPct) ? Math.min(90, Math.max(0, descontoPct)) : 0;
  const n = Number.isInteger(parcelas) ? Math.min(24, Math.max(1, parcelas)) : 1;
  const vistaCentavos = Math.round(ipvaCentavos * (1 - desconto / 100));
  const economiaCentavos = ipvaCentavos - vistaCentavos;
  const parcelasCentavos = dividirParcelas(ipvaCentavos, n);
  const taxa = taxaEquivalenteMensal(vistaCentavos, parcelasCentavos);
  return {
    ipvaCentavos,
    descontoPct: desconto,
    vistaCentavos,
    economiaCentavos,
    parcelas: n,
    parcelasCentavos,
    taxaEquivalentePctMes: taxa,
    // Quanto o dinheiro parado precisaria render (líquido) para
    // parcelar empatar: é a própria taxa equivalente.
    veredito: veredito(desconto, taxa, n),
  };
}

function veredito(descontoPct, taxaPctMes, parcelas) {
  if (parcelas < 2) return 'Sem parcelamento neste cenário: o pagamento é em cota única.';
  if (descontoPct <= 0) {
    return 'Sem desconto à vista, parcelar no calendário oficial não custa nada a mais — só não atrase, porque multa e juros de mora comem qualquer folga.';
  }
  if (taxaPctMes === null) return 'Compare o desconto com o rendimento do seu dinheiro antes de decidir.';
  const taxaFmt = taxaPctMes.toFixed(2).replace('.', ',');
  return `Abrir mão do desconto de ${String(descontoPct).replace('.', ',')}% para parcelar equivale a pagar ${taxaFmt}% ao mês. `
    + 'Se o dinheiro parado rende menos que isso (líquido de imposto), à vista ganha. '
    + 'Se pagar à vista esvazia sua reserva de emergência, parcelar sem juros pode ser o caminho prudente.';
}

// Datas mensais a partir da primeira, mesmo dia do mês, com ajuste
// para o próximo dia útil quando cai em sábado/domingo. Feriados
// estaduais não são calculados — a interface avisa para conferir na
// guia oficial. Retorna lista de ISO (yyyy-mm-dd).
export function datasParcelas(primeiraIso, n) {
  if (typeof primeiraIso !== 'string' || !Number.isInteger(n) || n < 1 || n > 24) return [];
  const m = primeiraIso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return [];
  const ano0 = Number(m[1]);
  const mes0 = Number(m[2]) - 1;
  const dia0 = Number(m[3]);
  const datas = [];
  for (let k = 0; k < n; k += 1) {
    const ultimoDia = new Date(Date.UTC(ano0, mes0 + k + 1, 0)).getUTCDate();
    const d = new Date(Date.UTC(ano0, mes0 + k, Math.min(dia0, ultimoDia)));
    while (d.getUTCDay() === 0 || d.getUTCDay() === 6) {
      d.setUTCDate(d.getUTCDate() + 1);
    }
    datas.push(d.toISOString().slice(0, 10));
  }
  return datas;
}
