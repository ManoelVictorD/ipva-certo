// fuzz.mjs — fuzzing das funções puras (baseline A46).
// 2000 iterações com seed fixo (reprodutível): entradas aleatórias e
// hostis contra placa, valor, simulação, analisador de golpe e
// importação. Qualquer exceção ou invariante quebrada reprova o CI.

import { calcularIpva, datasParcelas, dividirParcelas, simular } from '../src/lib/calculo.js';
import { buscarEstado, dataCotaUnica } from '../src/lib/dados.js';
import { analisarMensagem } from '../src/lib/golpe.js';
import { importarJSON, normalizarSimulacao } from '../src/lib/store.js';
import { finalDaPlaca, parsePercentual, parseValor, textoSeguro } from '../src/lib/validators.js';

const ITERACOES = 2000;
let seed = 20261213;
function rand() {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed / 2147483648;
}
const ALFABETO = 'abcXYZ019 .-/()@<>"\'\u0000🚗áéç,%R$';
function lixo(max = 80) {
  const n = Math.floor(rand() * max);
  let s = '';
  for (let i = 0; i < n; i += 1) s += ALFABETO[Math.floor(rand() * ALFABETO.length)];
  return s;
}
function valorAleatorio() {
  const r = rand();
  if (r < 0.55) return lixo();
  if (r < 0.65) return Math.floor(rand() * 1e9) - 5e8;
  if (r < 0.75) return null;
  if (r < 0.85) return { uf: lixo(4), final: lixo(3), ipvaCentavos: rand() * 1e7 };
  return [lixo(10), lixo(10)];
}

let falhas = 0;
function check(nome, fn) {
  try {
    fn();
  } catch (erro) {
    falhas += 1;
    console.error(`FUZZ FALHOU em ${nome}: ${erro.message}`);
  }
}

for (let i = 0; i < ITERACOES; i += 1) {
  const a = valorAleatorio();
  const b = valorAleatorio();
  check('validadores', () => {
    const final = finalDaPlaca(a);
    if (final !== null && !/^[0-9]$/.test(final)) throw new Error('final inválido');
    const valor = parseValor(a);
    if (valor !== null && !(valor > 0 && valor <= 100_000_000)) throw new Error('valor fora do teto');
    const pct = parsePercentual(b);
    if (pct !== null && !(pct >= 0 && pct <= 90)) throw new Error('percentual fora da faixa');
    if (textoSeguro(a).length > 500) throw new Error('textoSeguro estourou o teto');
  });
  check('cálculo', () => {
    calcularIpva(rand() * 1e8, rand() * 30);
    const sim = simular({
      ipvaCentavos: Math.floor(rand() * 1e7),
      descontoPct: rand() * 120 - 10,
      parcelas: Math.floor(rand() * 30),
    });
    if (sim) {
      const soma = sim.parcelasCentavos.reduce((s, p) => s + p, 0);
      if (soma !== sim.ipvaCentavos) throw new Error('parcelas não somam o total');
      if (sim.vistaCentavos > sim.ipvaCentavos) throw new Error('à vista maior que o cheio');
      if (sim.economiaCentavos < 0) throw new Error('economia negativa');
    }
    const partes = dividirParcelas(Math.floor(rand() * 1e6), 1 + Math.floor(rand() * 24));
    if (!partes || partes.some((p) => p < 0)) throw new Error('parcela negativa');
    datasParcelas(lixo(12), Math.floor(rand() * 30));
  });
  check('dados e golpe', () => {
    const e = buscarEstado(lixo(3));
    if (e && !e.confirmado && dataCotaUnica(e, '1') !== null) {
      throw new Error('UF a verificar retornou data (inventada!)');
    }
    const r = analisarMensagem(lixo(400));
    if (!(r.risco >= 0 && r.risco <= 100)) throw new Error('risco fora da faixa');
  });
  check('importação', () => {
    importarJSON(lixo(300));
    normalizarSimulacao(a);
  });
}

if (falhas > 0) {
  console.error(`FUZZ: ${falhas} falha(s) em ${ITERACOES} iterações.`);
  process.exit(1);
}
console.log(`FUZZ OK: ${ITERACOES} iterações sem crash nem invariante quebrada.`);
