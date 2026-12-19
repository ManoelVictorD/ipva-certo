// main.js — interface do IPVA Certo (PWA 100% local).
//
// Sem framework e sem dependência de runtime: DOM construído com
// textContent (dado do usuário nunca vira HTML), estado no
// localStorage via store.js. Nenhuma chamada de rede além do shell.

import {
  DATA_CONFERENCIA, ESTADOS_A_VERIFICAR, ESTADOS_CONFIRMADOS,
  buscarEstado, dataCotaUnica, parcelasMaxPara,
} from './lib/dados.js';
import {
  calcularIpva, datasParcelas, formatarBRL, formatarData, paraCentavos, simular,
} from './lib/calculo.js';
import { CHECKLIST_GUIA_OFICIAL, analisarMensagem } from './lib/golpe.js';
import { carregar, exportarJSON, importarJSON, salvar } from './lib/store.js';
import { finalDaPlaca, parsePercentual, parseValor } from './lib/validators.js';

const app = document.getElementById('app');
let salvas = carregar();

const estado = {
  uf: 'SP',
  final: '1',
  modoValor: 'venal', // 'venal' | 'ipva'
  tipo: 'passeio',
};

function h(tag, attrs = {}, ...filhos) {
  const el = document.createElement(tag);
  for (const [chave, valor] of Object.entries(attrs)) {
    if (valor === null || valor === undefined || valor === false) continue;
    if (chave === 'class') el.className = valor;
    else if (chave.startsWith('on') && typeof valor === 'function') el.addEventListener(chave.slice(2), valor);
    else if (chave === 'text') el.textContent = valor;
    else el.setAttribute(chave, valor === true ? '' : String(valor));
  }
  for (const filho of filhos.flat(9)) {
    if (filho === null || filho === undefined || filho === false) continue;
    el.append(filho instanceof Node ? filho : document.createTextNode(String(filho)));
  }
  return el;
}

let toastTimer = null;
function toast(mensagem) {
  const el = document.getElementById('toast');
  el.textContent = mensagem;
  el.classList.add('visivel');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('visivel'), 3400);
}

function persistir() {
  const resultado = salvar(salvas);
  if (!resultado.ok) toast(resultado.motivo);
  else salvas = resultado.itens;
  return resultado.ok;
}

// ---------- Hero ----------
function hero() {
  return h('div', { class: 'hero' },
    h('div', {},
      h('h1', {}, 'IPVA 2027 sem susto: ', h('span', { class: 'destaque' }, 'à vista ou parcelado?')),
      h('p', {}, 'Escolha o estado e o final da placa, informe o valor do veículo (ou o IPVA da guia) e veja o desconto à vista, as parcelas, o vencimento e o custo efetivo de parcelar — com os calendários oficiais já publicados para 2027.'),
      h('p', {}, 'E o principal: como conferir a guia oficial e não cair no boleto falso que circula todo janeiro.'),
      h('div', { class: 'acoes' },
        h('a', { class: 'botao amarelo', href: '#simulador' }, 'Simular agora'),
        h('a', { class: 'botao secundario', href: '#boleto-falso' }, 'Conferir boleto falso'),
      ),
    ),
    h('div', { class: 'placa', 'aria-hidden': 'true' },
      h('div', { class: 'faixa' }, 'BRASIL'),
      h('div', { class: 'numero' }, 'IPV2A27'),
      h('div', { class: 'legenda' }, 'o que manda é o ', h('strong', {}, 'final da placa')),
    ),
  );
}

// ---------- Simulador ----------
function opcoesEstados() {
  const grupoConfirmados = h('optgroup', { label: 'Calendário 2027 confirmado (ato oficial)' },
    ESTADOS_CONFIRMADOS.map((e) => h('option', { value: e.uf }, `${e.nome} (${e.uf}) — ${e.descontoVista}% à vista`)));
  const grupoVerificar = h('optgroup', { label: 'Calendário 2027 a verificar (exemplo editável)' },
    ESTADOS_A_VERIFICAR.map((e) => h('option', { value: e.uf }, `${e.nome} (${e.uf}) — a verificar`)));
  return [grupoConfirmados, grupoVerificar];
}

function simulador() {
  const refs = {};
  const resultadoEl = h('div', { class: 'resultado', id: 'resultado', 'aria-live': 'polite' });
  const infoEstadoEl = h('div', { id: 'info-estado' });

  const selUf = h('select', { id: 'campo-uf' }, opcoesEstados());
  selUf.value = estado.uf;
  const finaisEl = h('div', { class: 'finais', role: 'group', 'aria-label': 'Final da placa' },
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map((d) => h('button', {
      type: 'button',
      'aria-pressed': estado.final === d ? 'true' : 'false',
      'data-final': d,
      onclick: () => {
        estado.final = d;
        finaisEl.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.final === d ? 'true' : 'false'));
        atualizar();
      },
    }, d)));
  const campoPlaca = h('input', { id: 'campo-placa', type: 'text', placeholder: 'Ou digite a placa: ABC1D23', autocomplete: 'off', maxlength: '8' });
  campoPlaca.addEventListener('input', () => {
    const final = finalDaPlaca(campoPlaca.value);
    if (final) {
      estado.final = final;
      finaisEl.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.final === final ? 'true' : 'false'));
      atualizar();
    }
  });

  const selTipo = h('select', { id: 'campo-tipo' },
    h('option', { value: 'passeio' }, 'Carro de passeio / utilitário'),
    h('option', { value: 'moto' }, 'Motocicleta'),
    h('option', { value: 'caminhao' }, 'Caminhão'));
  selTipo.value = estado.tipo;

  const alternarEl = h('div', { class: 'alternar', role: 'group', 'aria-label': 'Como informar o valor' },
    h('button', { type: 'button', 'data-modo': 'venal', 'aria-pressed': 'true', onclick: () => trocarModo('venal') }, 'Valor do veículo'),
    h('button', { type: 'button', 'data-modo': 'ipva', 'aria-pressed': 'false', onclick: () => trocarModo('ipva') }, 'Valor do IPVA (guia)'));
  function trocarModo(modo) {
    estado.modoValor = modo;
    alternarEl.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.modo === modo ? 'true' : 'false'));
    refs.campoValorLabel.textContent = modo === 'venal' ? 'Valor venal do veículo (R$)' : 'Valor cheio do IPVA na guia (R$)';
    refs.campoAliquotaWrap.classList.toggle('oculto', modo !== 'venal');
    atualizar();
  }

  refs.campoValorLabel = h('label', { for: 'campo-valor' }, 'Valor venal do veículo (R$)');
  const campoValor = h('input', { id: 'campo-valor', type: 'text', inputmode: 'decimal', value: '80.000', autocomplete: 'off' });
  const campoAliquota = h('input', { id: 'campo-aliquota', type: 'text', inputmode: 'decimal', value: '4', autocomplete: 'off' });
  refs.campoAliquotaWrap = h('div', { class: 'campo' },
    h('label', { for: 'campo-aliquota' }, 'Alíquota do estado (%)'),
    campoAliquota,
    h('div', { class: 'ajuda', id: 'ajuda-aliquota' }, ''));
  const campoDesconto = h('input', { id: 'campo-desconto', type: 'text', inputmode: 'decimal', autocomplete: 'off' });
  const campoParcelas = h('input', { id: 'campo-parcelas', type: 'number', min: '1', max: '24', step: '1', autocomplete: 'off' });

  function preencherDoEstado() {
    const e = /** @type {any} */ (buscarEstado(estado.uf));
    if (!e) return;
    if (e.confirmado) {
      campoDesconto.value = String(e.descontoVista).replace('.', ',');
      campoParcelas.value = String(parcelasMaxPara(e, estado.final) ?? 1);
      const aliq = e.aliquotas?.[estado.tipo];
      if (aliq !== null && aliq !== undefined) campoAliquota.value = String(aliq).replace('.', ',');
    } else {
      campoDesconto.value = '3';
      campoParcelas.value = '3';
      if (e.aliquotaPasseio) campoAliquota.value = String(e.aliquotaPasseio).replace('.', ',');
    }
    atualizarInfoEstado(e);
  }

  function atualizarInfoEstado(e) {
    infoEstadoEl.replaceChildren();
    if (e.confirmado) {
      infoEstadoEl.append(
        h('p', {}, h('span', { class: 'selo confirmado' }, 'Calendário confirmado'), ' ', h('strong', {}, e.ato)),
        h('p', { class: 'ajuda' }, e.vencimentoTexto),
        h('p', { class: 'ajuda' }, e.aliquotaNota),
        ...e.notas.map((n) => h('p', { class: 'ajuda' }, `• ${n}`)),
        h('p', { class: 'ajuda' }, `Canal oficial: ${e.canalOficial}`),
      );
    } else {
      infoEstadoEl.append(
        h('p', {}, h('span', { class: 'selo verificar' }, 'Exemplo / a verificar')),
        h('p', { class: 'ajuda' }, `Até ${DATA_CONFERENCIA}, não localizamos o calendário oficial do IPVA 2027 de ${e.nome}. Os campos de desconto e parcelas abaixo são um exemplo editável — ajuste com os números da guia quando o estado publicar. Não trate como calendário real.`),
        h('p', { class: 'ajuda' }, `Canal oficial para conferir: ${e.canalOficial}`),
      );
    }
    const ajudaAliq = document.getElementById('ajuda-aliquota');
    if (ajudaAliq) {
      ajudaAliq.textContent = e.confirmado
        ? (e.aliquotas?.[estado.tipo] == null
          ? 'Alíquota desta categoria não confirmada aqui — informe a da sua guia.'
          : 'Pré-preenchida pela lei do estado; confira na guia.')
        : (e.aliquotaPasseio
          ? 'Alíquota de passeio em lei (conferida em 16/11/2026); calendário 2027 a verificar.'
          : 'Alíquota não confirmada aqui — informe a da sua guia.');
    }
  }

  function atualizar() {
    const e = /** @type {any} */ (buscarEstado(estado.uf));
    resultadoEl.replaceChildren();
    const valor = parseValor(campoValor.value);
    const desconto = parsePercentual(campoDesconto.value);
    const parcelas = Number.parseInt(campoParcelas.value, 10);
    if (!e || valor === null || desconto === null || !Number.isInteger(parcelas) || parcelas < 1 || parcelas > 24) {
      resultadoEl.append(h('p', { class: 'erro' }, 'Confira os valores: informe um valor válido, desconto entre 0% e 90% e parcelas entre 1 e 24.'));
      return;
    }
    let ipvaCentavos;
    if (estado.modoValor === 'venal') {
      const aliquota = parsePercentual(campoAliquota.value);
      if (aliquota === null || aliquota <= 0 || aliquota > 20) {
        resultadoEl.append(h('p', { class: 'erro' }, 'Informe a alíquota do seu estado (maior que 0% e até 20%).'));
        return;
      }
      ipvaCentavos = calcularIpva(valor, aliquota);
    } else {
      ipvaCentavos = paraCentavos(valor);
    }
    const sim = simular({ ipvaCentavos, descontoPct: desconto, parcelas });
    if (!sim) {
      resultadoEl.append(h('p', { class: 'erro' }, 'Não foi possível simular com esses valores.'));
      return;
    }
    const dataUnica = dataCotaUnica(e, estado.final);
    const maxFinal = parcelasMaxPara(e, estado.final);
    const hojeISO = new Date().toISOString().slice(0, 10);
    const prazoVencido = dataUnica !== null && dataUnica < hojeISO;
    const datas = dataUnica ? datasParcelas(dataUnica, sim.parcelas) : [];
    const rotuloExemplo = e.confirmado ? '' : ' (exemplo — calendário a verificar)';

    resultadoEl.append(
      h('div', { class: 'opcao destaque' },
        h('h3', {}, `À vista com ${String(sim.descontoPct).replace('.', ',')}% de desconto${rotuloExemplo}`),
        h('div', { class: 'valor' }, formatarBRL(sim.vistaCentavos)),
        h('div', { class: 'detalhe' },
          `IPVA cheio de ${formatarBRL(sim.ipvaCentavos)} — você economiza ${formatarBRL(sim.economiaCentavos)}.`,
          dataUnica
            ? ` Vencimento para placa final ${estado.final}: ${formatarData(dataUnica)}.${prazoVencido ? ' Prazo vencido — confira a próxima opção no canal oficial.' : ''}`
            : (e.confirmado ? ' Vencimento: veja o calendário do estado ao lado.' : ' Vencimento: a verificar no canal oficial.')),
      ),
      h('div', { class: 'opcao' },
        h('h3', {}, `Parcelado em ${sim.parcelas}x sem desconto${rotuloExemplo}`),
        h('div', { class: 'valor' }, `${sim.parcelas}x de ${formatarBRL(sim.parcelasCentavos[0])}`),
        h('div', { class: 'detalhe' },
          maxFinal !== null && sim.parcelas > maxFinal ? `Atenção: para placa final ${estado.final} o oficial é até ${maxFinal}x — ajuste as parcelas. ` : '',
          sim.parcelasCentavos[sim.parcelas - 1] !== sim.parcelasCentavos[0]
            ? `Última parcela de ${formatarBRL(sim.parcelasCentavos[sim.parcelas - 1])} (ajuste de centavos). Total: ${formatarBRL(sim.ipvaCentavos)}.`
            : `Total: ${formatarBRL(sim.ipvaCentavos)}.`,
          datas.length > 1
            ? ` Vencimentos estimados: ${datas.map(formatarData).join(' • ')} (mesmo dia do mês; feriado estadual pode deslocar — confira na guia).`
            : ''),
      ),
      h('div', { class: 'veredito' }, h('strong', {}, 'Custo efetivo de parcelar: '), sim.veredito),
      h('div', { class: 'acoes linha-botoes nao-imprimir' },
        h('button', {
          type: 'button', class: 'botao',
          onclick: () => {
            salvas = [{
              id: `sim-${Date.now().toString(36)}`,
              uf: estado.uf, final: estado.final,
              ipvaCentavos: sim.ipvaCentavos, descontoPct: sim.descontoPct,
              parcelas: sim.parcelas, criadaEm: new Date().toISOString(),
            }, ...salvas].slice(0, 50);
            if (persistir()) {
              toast('Simulação salva neste aparelho.');
              renderSalvas();
            }
          },
        }, 'Salvar simulação'),
        h('button', { type: 'button', class: 'botao secundario', onclick: () => window.print() }, 'Imprimir / PDF'),
      ),
    );
  }

  selUf.addEventListener('change', () => { estado.uf = selUf.value; preencherDoEstado(); atualizar(); });
  selTipo.addEventListener('change', () => { estado.tipo = selTipo.value; preencherDoEstado(); atualizar(); });
  [campoValor, campoAliquota, campoDesconto, campoParcelas].forEach((c) => c.addEventListener('input', atualizar));

  const formulario = h('div', { class: 'cartao' },
    h('div', { class: 'campo' }, h('label', { for: 'campo-uf' }, 'Estado do veículo'), selUf),
    infoEstadoEl,
    h('div', { class: 'campo' }, h('label', {}, 'Final da placa'), finaisEl,
      h('div', { class: 'ajuda' }, 'O vencimento segue o último número da placa.')),
    h('div', { class: 'campo' }, h('label', { for: 'campo-placa' }, 'Placa (opcional, só para achar o final)'), campoPlaca,
      h('div', { class: 'ajuda' }, 'A placa não sai do aparelho e não é salva.')),
    h('div', { class: 'campo' }, h('label', { for: 'campo-tipo' }, 'Tipo de veículo'), selTipo),
    alternarEl,
    h('div', { class: 'campo' }, refs.campoValorLabel, campoValor),
    refs.campoAliquotaWrap,
    h('div', { class: 'campo' }, h('label', { for: 'campo-desconto' }, 'Desconto à vista (%)'), campoDesconto,
      h('div', { class: 'ajuda' }, 'Pré-preenchido pelo ato oficial quando confirmado; editável para testar cenários.')),
    h('div', { class: 'campo' }, h('label', { for: 'campo-parcelas' }, 'Parcelas no calendário oficial'), campoParcelas),
  );

  preencherDoEstado();
  // atualizar depois de montar (ajuda-aliquota precisa existir)
  requestAnimationFrame(atualizar);

  return h('section', { class: 'bloco', id: 'simulador' },
    h('h2', {}, 'Simulador IPVA 2027'),
    h('p', { class: 'sub' }, `Calendários conferidos em ${DATA_CONFERENCIA}. Estado sem ato oficial localizado entra como exemplo editável, fora da vitrine de dados confirmados — aqui, projeção nunca vira data real.`),
    h('div', { class: 'grade' }, formulario, resultadoEl),
  );
}

// ---------- Calendário ----------
function calendario() {
  const linhasConfirmadas = ESTADOS_CONFIRMADOS.map((e) => h('tr', {},
    h('td', {}, h('strong', {}, `${e.uf}`), ` — ${e.nome}`),
    h('td', {}, `${e.descontoVista}%`),
    h('td', {}, e.parcelasMax ? `até ${e.parcelasMax}x` : 'ver nota'),
    h('td', {}, e.vencimentoTexto),
    h('td', {}, e.ato),
  ));
  const linhasVerificar = ESTADOS_A_VERIFICAR.map((e) => h('tr', {},
    h('td', {}, h('strong', {}, `${e.uf}`), ` — ${e.nome}`),
    h('td', {}, e.aliquotaPasseio ? `${String(e.aliquotaPasseio).replace('.', ',')}% (em lei)` : 'a verificar'),
    h('td', {}, e.canalOficial),
  ));
  return h('section', { class: 'bloco', id: 'calendario' },
    h('h2', {}, 'Calendário IPVA 2027 — o que já é oficial'),
    h('p', { class: 'sub' }, `Até ${DATA_CONFERENCIA}, ${ESTADOS_CONFIRMADOS.length} unidades da federação tinham calendário/desconto 2027 publicado em ato oficial e localizado na nossa conferência. As demais publicam entre novembro e dezembro — confira no canal oficial do seu estado.`),
    h('div', { class: 'cartao tabela-rolavel', tabindex: '0', role: 'region', 'aria-label': 'Calendário IPVA 2027 confirmado, rolável horizontalmente' },
      h('table', {},
        h('thead', {}, h('tr', {},
          h('th', {}, 'Estado'), h('th', {}, 'Desconto à vista'), h('th', {}, 'Parcelas'),
          h('th', {}, 'Vencimento'), h('th', {}, 'Ato oficial'))),
        h('tbody', {}, linhasConfirmadas))),
    h('h3', { class: 'titulo-verde espaco-topo' }, 'Ainda a verificar (sem calendário confirmado na conferência)'),
    h('p', { class: 'sub' }, 'Para estes estados não inventamos data nem desconto: use o simulador como exemplo editável e confirme no canal oficial.'),
    h('div', { class: 'cartao tabela-rolavel', tabindex: '0', role: 'region', 'aria-label': 'Estados ainda a verificar, rolável horizontalmente' },
      h('table', {},
        h('thead', {}, h('tr', {}, h('th', {}, 'Estado'), h('th', {}, 'Alíquota passeio'), h('th', {}, 'Canal oficial'))),
        h('tbody', {}, linhasVerificar))),
    h('p', { class: 'sub espaco-topo-pequeno' },
      'Carros de passeio, caminhonetes e mistos com 20 anos ou mais de fabricação não pagam IPVA (Emenda Constitucional nº 137/2025). Alguns estados isentam antes, como o ES (mais de 15 anos).'),
  );
}

// ---------- Boleto falso ----------
function boletoFalso() {
  const area = h('textarea', {
    id: 'campo-mensagem', rows: '5',
    placeholder: 'Cole aqui o texto da mensagem que você recebeu (SMS, WhatsApp, e-mail)…',
  });
  const saida = h('div', { id: 'analise-saida', 'aria-live': 'polite' });
  const exemplo = 'URGENTE: seu IPVA 2027 vence hoje! Pague com 40% de desconto pelo link bit.ly/ipva2027 e garanta seu QR Code Pix. Última chance!';
  return h('section', { class: 'bloco', id: 'boleto-falso' },
    h('h2', {}, 'Boleto falso: confira antes de pagar'),
    h('p', { class: 'sub' }, 'Todo janeiro circulam SMS, WhatsApp e sites que imitam a Secretaria da Fazenda. A regra é simples: ', h('strong', {}, 'nunca pague link de mensagem'), '. Guia e QR Code do IPVA só nascem dentro do site oficial, que você abre digitando o endereço.'),
    h('div', { class: 'grade' },
      h('div', { class: 'cartao' },
        h('h3', { class: 'titulo-verde sem-topo' }, 'Analisar uma mensagem suspeita'),
        h('div', { class: 'campo' }, h('label', { for: 'campo-mensagem' }, 'Texto da mensagem'), area,
          h('div', { class: 'ajuda' }, 'A análise é local: o texto não sai do seu aparelho.')),
        h('div', { class: 'linha-botoes' },
          h('button', {
            type: 'button', class: 'botao',
            onclick: () => {
              const r = analisarMensagem(area.value);
              saida.replaceChildren(
                h('div', { class: (r.nivel === 'nao-pague' ? 'alerta-golpe' : 'veredito') + ' espaco-topo-pequeno' },
                  h('h3', {}, r.nivel === 'nao-pague' ? 'Não pague' : r.nivel === 'suspeito' ? 'Suspeito — não clique' : 'Sem sinal clássico'),
                  h('p', {}, r.veredito),
                  r.sinais.length
                    ? h('ul', {}, r.sinais.map((s) => h('li', {}, h('strong', {}, `${s.rotulo}: `), s.detalhe)))
                    : null,
                ),
              );
            },
          }, 'Analisar mensagem'),
          h('button', {
            type: 'button', class: 'botao secundario',
            onclick: () => { area.value = exemplo; },
          }, 'Usar exemplo de golpe'),
        ),
        saida,
      ),
      h('div', { class: 'cartao' },
        h('h3', { class: 'titulo-verde sem-topo' }, 'Como conferir a guia oficial'),
        h('ul', { class: 'checklist' }, CHECKLIST_GUIA_OFICIAL.map((item) => h('li', {}, item))),
      ),
    ),
  );
}

// ---------- Salvas ----------
let salvasEl = null;
function renderSalvas() {
  if (!salvasEl) return;
  salvasEl.replaceChildren();
  if (salvas.length === 0) {
    salvasEl.append(h('p', { class: 'sub' }, 'Nenhuma simulação salva ainda. Faça uma simulação e toque em "Salvar simulação" — fica só neste aparelho.'));
    return;
  }
  for (const s of salvas) {
    const sim = simular({ ipvaCentavos: s.ipvaCentavos, descontoPct: s.descontoPct, parcelas: s.parcelas });
    salvasEl.append(h('div', { class: 'salva' },
      h('div', {},
        h('strong', {}, `${s.uf} • placa final ${s.final}`),
        h('div', { class: 'ajuda detalhe-salva' },
          sim
            ? `À vista ${formatarBRL(sim.vistaCentavos)} (${String(s.descontoPct).replace('.', ',')}% off) ou ${s.parcelas}x de ${formatarBRL(sim.parcelasCentavos[0])} — IPVA cheio ${formatarBRL(s.ipvaCentavos)}`
            : `IPVA cheio ${formatarBRL(s.ipvaCentavos)}`),
      ),
      h('button', {
        type: 'button', class: 'botao secundario',
        onclick: () => { salvas = salvas.filter((x) => x.id !== s.id); persistir(); renderSalvas(); toast('Simulação removida.'); },
      }, 'Remover'),
    ));
  }
}

function secaoSalvas() {
  salvasEl = h('div', { id: 'lista-salvas' });
  const arquivo = h('input', { type: 'file', accept: 'application/json', class: 'oculto' });
  arquivo.addEventListener('change', async () => {
    const f = arquivo.files?.[0];
    if (!f) return;
    if (f.size > 200_000) { toast('Arquivo muito grande (máx. 200 KB).'); return; }
    const importadas = importarJSON(await f.text());
    if (importadas.length === 0) { toast('Arquivo sem simulações válidas.'); return; }
    salvas = [...importadas, ...salvas].slice(0, 50);
    if (persistir()) { renderSalvas(); toast(`${importadas.length} simulação(ões) importada(s).`); }
  });
  const secao = h('section', { class: 'bloco', id: 'salvas' },
    h('h2', {}, 'Simulações salvas'),
    h('p', { class: 'sub' }, 'Guardadas só no armazenamento local deste aparelho. Exporte em JSON para levar a outro aparelho.'),
    h('div', { class: 'cartao' },
      salvasEl,
      h('div', { class: 'linha-botoes espaco-topo-pequeno' },
        h('button', {
          type: 'button', class: 'botao secundario',
          onclick: () => {
            const blob = new Blob([exportarJSON(salvas)], { type: 'application/json' });
            const a = h('a', { href: URL.createObjectURL(blob), download: 'ipva-certo-simulacoes.json' });
            document.body.append(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(a.href), 1000);
          },
        }, 'Exportar JSON'),
        h('button', { type: 'button', class: 'botao secundario', onclick: () => arquivo.click() }, 'Importar JSON'),
        arquivo,
      ),
    ),
  );
  renderSalvas();
  return secao;
}

// ---------- Fontes ----------
function fontes() {
  return h('section', { class: 'bloco', id: 'fontes' },
    h('h2', {}, 'Fontes, limites e honestidade dos dados'),
    h('div', { class: 'cartao' },
      h('p', {}, h('strong', {}, `Conferência feita em ${DATA_CONFERENCIA}. `),
        'Calendários e descontos marcados como confirmados vêm de ato oficial de cada estado (decreto, portaria, instrução normativa ou comunicado da Sefaz), reunidos e citados pelas fontes abaixo. Alíquotas são as da lei em vigor em cada estado.'),
      h('ul', {},
        h('li', {}, 'Fui Perguntar — "IPVA 2027: calendário, desconto e parcelamento por estado" (regras oficiais publicadas até 07/12/2026): SP, PR, GO, MS, DF, PB, ES e SE.'),
        h('li', {}, 'Money Hoje — "IPVA 2027 por estado — prazos e final da placa" (confirmado até 11/12/2026, com o documento do governo de cada UF): inclui BA (Portaria nº 150/2026) e RS (Receita Estadual).'),
        h('li', {}, 'Sem Parar — "IPVA 2027 e 2026: calendário, alíquotas e descontos por estado" (alíquotas em lei, 16/11/2026) e página de MG (calendário ainda não publicado em 07/12/2026).'),
      ),
      h('p', {}, h('strong', {}, 'Limites: '),
        'isto é uma simulação informativa, sem vínculo com nenhuma Secretaria da Fazenda. Valor venal, alíquota da sua categoria, benefícios (Bom Pagador, Bom Motorista, Nota Goiana etc.), taxas e multas só a guia oficial confirma. Datas de parcelas seguintes ao primeiro vencimento são estimadas pelo mesmo dia do mês — feriado estadual pode deslocar. Estado marcado "a verificar" não tinha calendário 2027 localizado na conferência; os números dele aqui são exemplo editável, nunca calendário real.'),
      h('p', {}, 'Nenhum dado sai do aparelho: sem cadastro, sem servidor, sem rastreamento. Funciona offline depois da primeira visita e pode ser instalado como aplicativo (PWA).'),
    ),
  );
}

app.replaceChildren(hero(), simulador(), calendario(), boletoFalso(), secaoSalvas(), fontes());

// Selo de rede + service worker (PWA offline instalável).
function atualizarSelo() {
  const selo = document.getElementById('selo-rede');
  if (selo) selo.textContent = navigator.onLine ? 'Offline pronto' : 'Você está offline';
}
window.addEventListener('online', atualizarSelo);
window.addEventListener('offline', atualizarSelo);
atualizarSelo();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {
    // Sem service worker o app continua funcionando online; o selo
    // não promete offline que não existe.
    const selo = document.getElementById('selo-rede');
    if (selo) selo.textContent = 'Online';
  });
}

// Estado carregando (A95): inicialização concluída — remove o skeleton
// inicial do HTML (sem ele, a tela nunca fica presa em "Carregando…").
document.querySelector('[data-estado="carregando"]')?.remove();
