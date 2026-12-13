// dados.js — base de dados do IPVA 2027 por unidade da federação.
//
// REGRA DE HONESTIDADE (não negociável): só entra como "confirmado" o
// calendário/desconto publicado em ato oficial (decreto, portaria,
// instrução normativa ou comunicado da Sefaz) e conferido em pesquisa
// web em 13/12/2026. UF sem ato oficial localizado até essa data fica
// como "a verificar": aparece fora da vitrine de dados confirmados, sem
// data inventada, e o simulador usa parâmetros editáveis rotulados
// como exemplo. Nunca apresentar projeção como calendário real.
//
// Fontes da conferência de 13/12/2026 (atos oficiais citados por cada
// fonte; ver README.md, seção Fontes):
// - Fui Perguntar, "IPVA 2027: calendário, desconto e parcelamento por
//   estado" (regras oficiais publicadas até 07/12/2026).
// - Money Hoje, "IPVA 2027 por estado — prazos e final da placa"
//   (prazos confirmados até 11/12/2026, com link para o documento ou
//   comunicado do governo de cada UF).
// - Sem Parar, "IPVA 2027 e 2026: calendário, alíquotas e descontos por
//   estado" (alíquotas em lei, conferido em 16/11/2026) e páginas por
//   estado (MG conferido em 07/12/2026: calendário ainda não publicado).

export const DATA_CONFERENCIA = '13/12/2026';

// diasPorFinal: dia/mês da cota única com desconto (e da 1ª parcela,
// quando coincidem) para cada final de placa, no formato ISO.
// Só entram datas exatas confirmadas; quando a fonte confirma só o
// mês ou a janela, o campo fica null e o texto explica.
export const ESTADOS_CONFIRMADOS = [
  {
    uf: 'SP', nome: 'São Paulo', confirmado: true,
    ato: 'Decreto nº 70.960, de 6/11/2026 (Diário Oficial de 9/11/2026)',
    descontoVista: 3, parcelasMax: 5,
    aliquotas: { passeio: 4, moto: 2, caminhao: 1.5 },
    aliquotaNota: 'Lei estadual nº 13.296/2008, art. 9º. Híbridos flex que eram isentos pagam 1% em 2027 (Lei nº 18.065/2024).',
    diasPorFinal: { 1: '2027-01-11', 2: '2027-01-12', 3: '2027-01-13', 4: '2027-01-14', 5: '2027-01-15', 6: '2027-01-18', 7: '2027-01-19', 8: '2027-01-20', 9: '2027-01-21', 0: '2027-01-22' },
    vencimentoTexto: 'Cota única com 3% ou 1ª parcela em janeiro, pelo final da placa (11 a 22/01). Cota única sem desconto em fevereiro, no mesmo dia. Parcelas seguintes no mesmo dia do mês (próximo dia útil se cair em fim de semana ou feriado).',
    notas: [
      'Parcelamento: até 5x para débito a partir de 10 UFESPs; 4x de 8 a menos de 10; 3x de 6 a menos de 8; abaixo de 6 UFESPs, só à vista.',
      'Caminhões têm calendário próprio (cota única sem desconto até 22/04/2027).',
      'No Pix oficial, o recebedor é a Secretaria da Fazenda e Planejamento / Diretoria Geral de Finanças (CNPJ 46.377.222/0003-90, Banco do Brasil). Outro nome = não pague.',
    ],
    canalOficial: 'Portal do IPVA da Secretaria da Fazenda de SP (domínio sp.gov.br) — digite o endereço, não clique em anúncio.',
  },
  {
    uf: 'PR', nome: 'Paraná', confirmado: true,
    ato: 'Calendário divulgado pela Sefa-PR em 7/12/2026',
    descontoVista: 6, parcelasMax: 5,
    aliquotas: { passeio: 1.9, moto: 1.9, caminhao: null },
    aliquotaNota: 'Alíquota geral de 1,9% em lei.',
    diasPorFinal: { 1: '2027-01-12', 2: '2027-01-12', 3: '2027-01-13', 4: '2027-01-13', 5: '2027-01-14', 6: '2027-01-14', 7: '2027-01-15', 8: '2027-01-15', 9: '2027-01-18', 0: '2027-01-18' },
    vencimentoTexto: 'Cota única com 6% ou 1ª parcela de 12 a 18/01/2027, pelo final da placa. Até 5 cotas sem desconto, de janeiro a maio.',
    notas: ['Confira o recebedor na guia: a Fazenda orienta conferir "Governo do Paraná — Secretaria de Estado da Fazenda".'],
    canalOficial: 'Site da Secretaria da Fazenda do Paraná (fazenda.pr.gov.br) — digite o endereço.',
  },
  {
    uf: 'GO', nome: 'Goiás', confirmado: true,
    ato: 'Instrução Normativa nº 1.652/2026, de 1/12/2026',
    descontoVista: 8, parcelasMax: 10, parcelasPorFinal: { 1: 9, 2: 9 },
    aliquotas: { passeio: null, moto: 3, caminhao: null },
    aliquotaNota: 'Passeio entre 3% e 3,75% conforme a categoria — confira a alíquota do seu veículo na guia.',
    diasPorFinal: null,
    dataCotaUnica: '2027-01-15',
    vencimentoTexto: 'Cota única com 8% ou 1ª parcela até 15/01/2027, para todas as placas. Parcelas no dia 15 de cada mês (próximo dia útil se cair em feriado ou fim de semana), até setembro (finais 1 e 2, 9 parcelas) ou outubro (demais finais, 10 parcelas).',
    notas: ['O desconto de 8% incide depois de outros benefícios (ex.: Nota Goiana), se houver.'],
    canalOficial: 'Secretaria da Economia de Goiás — canais oficiais do governo estadual (go.gov.br).',
  },
  {
    uf: 'MS', nome: 'Mato Grosso do Sul', confirmado: true,
    ato: 'Calendário divulgado pela Sefaz-MS em 1/12/2026',
    descontoVista: 15, parcelasMax: 5,
    aliquotas: { passeio: 3, moto: 2, caminhao: null },
    aliquotaNota: 'Alíquota de passeio de 3% em lei.',
    diasPorFinal: null,
    dataCotaUnica: '2026-12-28',
    vencimentoTexto: 'Cota única com 15% até 28/12/2026. Depois, cota única sem desconto até 29/01/2027 ou até 5 parcelas sem desconto, de janeiro a maio de 2027.',
    notas: ['É o prazo mais cedo do país: quem quer os 15% paga ainda em dezembro de 2026.'],
    canalOficial: 'Sefaz-MS / e-Fazenda (consulta com placa e Renavam ou acesso gov.br).',
  },
  {
    uf: 'DF', nome: 'Distrito Federal', confirmado: true,
    ato: 'Portaria nº 832/2026, publicada em 25/11/2026',
    descontoVista: 10, parcelasMax: 6,
    aliquotas: { passeio: 3, moto: 2, caminhao: null },
    aliquotaNota: 'Alíquota de passeio de 3% em lei.',
    diasPorFinal: { 1: '2027-02-22', 2: '2027-02-22', 3: '2027-02-23', 4: '2027-02-23', 5: '2027-02-24', 6: '2027-02-24', 7: '2027-02-25', 8: '2027-02-25', 9: '2027-02-26', 0: '2027-02-26' },
    vencimentoTexto: 'Cota única ou 1ª parcela de 22 a 26/02/2027, pelo final da placa. Até 6 parcelas.',
    notas: [
      'Desconto de 10% no pagamento integral até o vencimento, se não houver débito de anos anteriores.',
      'Parcela mínima de R$ 50; imposto abaixo de R$ 100 é só em cota única.',
    ],
    canalOficial: 'Receita da Secretaria de Fazenda do DF (fazenda.df.gov.br).',
  },
  {
    uf: 'PB', nome: 'Paraíba', confirmado: true,
    ato: 'Portaria nº 255/2026, publicada em 3/12/2026',
    descontoVista: 10, parcelasMax: 3,
    aliquotas: { passeio: 2.5, moto: 2.5, caminhao: null },
    aliquotaNota: 'Alíquota geral de 2,5% em lei.',
    diasPorFinal: { 1: '2027-01-29', 2: '2027-02-26', 0: '2027-10-29' },
    vencimentoTexto: 'Calendário pelo mês da placa: a 1ª parcela (ou cota única com 10%) vence no fim do mês correspondente ao final — final 1 em 29/01/2027, final 2 em 26/02, até o final 0 em 29/10. Até 3 parcelas. Confira a data exata do seu final na portaria.',
    notas: ['A cota única sem desconto vence no mês da 3ª parcela.'],
    canalOficial: 'Portal da Sefaz-PB (sefaz.pb.gov.br).',
  },
  {
    uf: 'ES', nome: 'Espírito Santo', confirmado: true,
    ato: 'Decreto nº 6.530-R, publicado em 18/11/2026',
    descontoVista: 15, parcelasMax: 6,
    aliquotas: { passeio: 2, moto: 1, caminhao: null },
    aliquotaNota: 'Alíquota de passeio de 2% em lei. Veículos com mais de 15 anos (fabricados até 2011) são isentos em 2027.',
    diasPorFinal: { 1: '2027-04-01', 2: '2027-04-01', 3: '2027-04-02', 4: '2027-04-02', 5: '2027-04-06', 6: '2027-04-06', 7: '2027-04-07', 8: '2027-04-07', 9: '2027-04-08', 0: '2027-04-08' },
    vencimentoTexto: 'Cota única com 15% ou 1ª parcela de 1º a 8/04/2027, pelo final da placa. Até 6 cotas mensais, de abril a setembro.',
    notas: ['A Sefaz e o Detran do ES não enviam boletos — guia só pelo site oficial.'],
    canalOficial: 'Sefaz-ES (sefaz.es.gov.br) — boletos disponíveis na internet a partir de janeiro.',
  },
  {
    uf: 'SE', nome: 'Sergipe', confirmado: true,
    ato: 'Calendário publicado no Diário Oficial de 24/11/2026',
    descontoVista: 10, parcelasMax: null,
    aliquotas: { passeio: null, moto: null, caminhao: null },
    aliquotaNota: 'Passeio entre 2,5% e 3% conforme a categoria — confira na guia.',
    diasPorFinal: null,
    dataCotaUnica: '2027-03-31',
    vencimentoTexto: 'Pagamento integral com 10% até 31/03/2027, qualquer placa (liberado desde 1/01/2027). Sem desconto, o prazo segue o mês da placa: finais 1 e 2 até 30/04, 3 e 4 até 31/05, 5 até 30/06, e assim por diante até o final 0, em novembro.',
    notas: ['Parcelamento oficial sem desconto não consta do calendário conferido — confira na Sefaz-SE antes de assumir parcelas.'],
    canalOficial: 'Detran-SE ou Sefaz-SE (guia emitida no site oficial; pagamento no Banese).',
  },
  {
    uf: 'BA', nome: 'Bahia', confirmado: true,
    ato: 'Portaria nº 150/2026 (Diário Oficial de 10/12/2026)',
    descontoVista: 15, parcelasMax: 5,
    aliquotas: { passeio: 2.5, moto: 1, caminhao: null },
    aliquotaNota: 'Passeio flex 2,5%; diesel 3%. Confira a categoria na guia.',
    diasPorFinal: null,
    dataCotaUnica: '2027-02-12',
    vencimentoTexto: 'Antecipação integral com 15% até 12/02/2027. Há uma segunda opção de 8% de desconto com datas por final de placa no anexo da Portaria nº 150/2026 — confira a sua placa no anexo oficial.',
    notas: ['Imposto a partir de R$ 120 pode ser pago em até 5 parcelas; a 1ª precisa estar em dia para manter a opção.'],
    canalOficial: 'Sefaz-BA (sefaz.ba.gov.br) — confira o boleto pela placa na Inspetoria Eletrônica.',
  },
  {
    uf: 'RS', nome: 'Rio Grande do Sul', confirmado: true,
    ato: 'Calendário e descontos da Receita Estadual do RS (conferido em 11/12/2026)',
    descontoVista: 3, parcelasMax: 6,
    aliquotas: { passeio: 3, moto: 2, caminhao: 1 },
    aliquotaNota: 'Alíquota de passeio de 3% em lei. Descontos Bom Motorista e Bom Cidadão podem se somar — confira na guia.',
    diasPorFinal: null,
    dataCotaUnica: '2027-01-29',
    vencimentoTexto: 'Desconto por antecipação na cota única: 3% até 29/01/2027, 2% até 26/02 e 1% até 31/03 (em dezembro há ainda o efeito da atualização da UPF). Vencimento dos usados em 30/04/2027 para todas as placas. Parcelamento em até 6x com adesão de 31/12/2026 a 29/01/2027.',
    notas: ['O DetranRS alertou em 8/12/2026 sobre falsas ofertas de antecipação — confira só no canal oficial.'],
    canalOficial: 'Receita Estadual do RS (receita.rs.gov.br).',
  },
];

// UFs sem calendário 2027 confirmado na conferência de 13/12/2026.
// Alíquota de passeio em lei quando a fonte a registra (Sem Parar,
// 16/11/2026); null quando nem isso foi confirmado aqui.
export const ESTADOS_A_VERIFICAR = [
  { uf: 'AC', nome: 'Acre', aliquotaPasseio: 2, canalOficial: 'Sefaz-AC (sefaz.ac.gov.br)' },
  { uf: 'AL', nome: 'Alagoas', aliquotaPasseio: null, canalOficial: 'IPVA On-Line da Sefaz-AL (ipvaonline.sefaz.al.gov.br)' },
  { uf: 'AP', nome: 'Amapá', aliquotaPasseio: 3, canalOficial: 'Sefaz-AP (sefaz.portal.ap.gov.br)' },
  { uf: 'AM', nome: 'Amazonas', aliquotaPasseio: null, canalOficial: 'Serviços de IPVA da Sefaz-AM (sefaz.am.gov.br)' },
  { uf: 'CE', nome: 'Ceará', aliquotaPasseio: null, canalOficial: 'Portal do IPVA da Sefaz-CE (ipva.sefaz.ce.gov.br)' },
  { uf: 'MA', nome: 'Maranhão', aliquotaPasseio: null, canalOficial: 'Detran-MA, emissão de boletos (detran.ma.gov.br)' },
  { uf: 'MT', nome: 'Mato Grosso', aliquotaPasseio: null, canalOficial: 'Portal do Governo de MT, consulta e emissão (portal.mt.gov.br)' },
  { uf: 'MG', nome: 'Minas Gerais', aliquotaPasseio: 4, canalOficial: 'Secretaria de Fazenda de MG, consulta de valores (fazenda.mg.gov.br)' },
  { uf: 'PA', nome: 'Pará', aliquotaPasseio: 2.5, canalOficial: 'Governo do Pará / Sefa-PA (pa.gov.br)' },
  { uf: 'PE', nome: 'Pernambuco', aliquotaPasseio: 2.4, canalOficial: 'Sefaz-PE, pagamento e parcelamento (sefaz.pe.gov.br)' },
  { uf: 'PI', nome: 'Piauí', aliquotaPasseio: 2.5, canalOficial: 'SiatWeb da Sefaz-PI, emissão do DAR (siatweb.sefaz.pi.gov.br)' },
  { uf: 'RJ', nome: 'Rio de Janeiro', aliquotaPasseio: null, canalOficial: 'Fazenda RJ, IPVA (portal.fazenda.rj.gov.br)' },
  { uf: 'RN', nome: 'Rio Grande do Norte', aliquotaPasseio: null, canalOficial: 'Sefaz-RN, formas de pagamento (sefaz.rn.gov.br)' },
  { uf: 'RO', nome: 'Rondônia', aliquotaPasseio: null, canalOficial: 'Sefin-RO (sefin.ro.gov.br)' },
  { uf: 'RR', nome: 'Roraima', aliquotaPasseio: null, canalOficial: 'Sefaz-RR (sefaz.rr.gov.br)' },
  { uf: 'SC', nome: 'Santa Catarina', aliquotaPasseio: null, canalOficial: 'Consulta e emissão de DARE (sc.gov.br)' },
  { uf: 'TO', nome: 'Tocantins', aliquotaPasseio: null, canalOficial: 'Sefaz-TO, IPVA (ipva.sefaz.to.gov.br)' },
];

export function buscarEstado(uf) {
  const codigo = String(uf ?? '').trim().toUpperCase();
  const confirmado = ESTADOS_CONFIRMADOS.find((e) => e.uf === codigo);
  if (confirmado) return confirmado;
  const aVerificar = ESTADOS_A_VERIFICAR.find((e) => e.uf === codigo);
  if (aVerificar) return { ...aVerificar, confirmado: false };
  return null;
}

// Data exata da cota única com desconto para o final de placa, quando
// confirmada. Retorna null quando só o mês/janela é conhecido — a
// interface mostra o texto, nunca uma data inventada.
export function dataCotaUnica(estado, finalPlaca) {
  if (!estado || !estado.confirmado) return null;
  const final = String(finalPlaca ?? '');
  if (estado.diasPorFinal && estado.diasPorFinal[final]) return estado.diasPorFinal[final];
  if (estado.dataCotaUnica) return estado.dataCotaUnica;
  return null;
}

// Máximo de parcelas para o final de placa (GO: finais 1 e 2 têm 9).
export function parcelasMaxPara(estado, finalPlaca) {
  if (!estado || !estado.confirmado) return null;
  const porFinal = estado.parcelasPorFinal?.[String(finalPlaca ?? '')];
  return porFinal ?? estado.parcelasMax ?? null;
}
