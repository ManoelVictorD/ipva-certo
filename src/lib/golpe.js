// golpe.js — analisador local de mensagem suspeita de IPVA.
//
// O golpe clássico de janeiro: SMS/WhatsApp/e-mail com link para
// "consultar e pagar o IPVA com desconto", site que imita a Sefaz e
// QR Code Pix para conta de laranja. As Secretarias da Fazenda não
// enviam boleto nem QR Code por mensagem. Este analisador roda 100%
// no aparelho: nada do texto colado sai daqui.

const SINAIS = [
  {
    id: 'link',
    rotulo: 'Contém link',
    padrao: /(hxxps?:\/\/|https?:\/\/|www\.|\[\.\]|\b[a-z0-9-]+\.(com|net|org|info|xyz|top|site|online|click|br)(\/|\b))/i,
    detalhe: 'Guia oficial não chega por link de mensagem. Digite você mesmo o endereço da Sefaz do seu estado no navegador.',
    peso: 35,
  },
  {
    id: 'encurtador',
    rotulo: 'Link encurtado ou domínio estranho',
    padrao: /(bit\.ly|tinyurl|encurtador|t\.co\/|goo\.gl|rb\.gy|shorturl)/i,
    detalhe: 'Encurtador esconde o destino. Órgão público usa domínio .gov.br, sem encurtar.',
    peso: 30,
  },
  {
    id: 'urgencia',
    rotulo: 'Pressão de urgência',
    padrao: /(última chance|ultima chance|vence hoje|pague hoje|pagar hoje|expira|urgente|imediat|bloqueio|apreens|protesto|negativ)/i,
    detalhe: 'Pressa é a ferramenta do golpe: sem tempo de conferir, a vítima paga.',
    peso: 20,
  },
  {
    id: 'desconto-absurdo',
    rotulo: 'Desconto bom demais',
    padrao: /((\b[2-9]\d\s?%|\b\d{3}\s?%)\s*(de\s*)?(desconto|off)|\b(vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa)\s+por\s+cento\s+(de\s+)?desconto)/i,
    detalhe: 'O maior desconto oficial de 2027 é 15% (ES e MS). Promessa acima disso não é da Fazenda.',
    peso: 30,
  },
  {
    id: 'pix-chave',
    rotulo: 'Pede Pix para chave avulsa',
    padrao: /(chave pix|pix copia|qr ?code|copia e cola|\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b)/i,
    detalhe: 'Pix do IPVA só é gerado dentro do site oficial, com recebedor sendo a Secretaria da Fazenda do estado.',
    peso: 25,
  },
  {
    id: 'boleto-anexo',
    rotulo: 'Boleto ou guia anexada',
    padrao: /((boleto|guia|dar|dae|dare)[^.!?]{0,40}(anex|segue|attached)|(segue|anexo|anexado)[^.!?]{0,40}(boleto|guia|dar|dae|dare))/i,
    detalhe: 'Sefaz não envia boleto por e-mail, SMS, WhatsApp ou carta. A guia nasce na consulta oficial, com placa e Renavam.',
    peso: 25,
  },
  {
    id: 'dados-pessoais',
    rotulo: 'Pede dados ou senha',
    padrao: /(senha|token|código de verificação|codigo de verificacao|confirme seus dados|atualize seu cadastro)/i,
    detalhe: 'Nenhum órgão pede senha ou código por mensagem.',
    peso: 30,
  },
];

export function analisarMensagem(texto) {
  // Analisa início E fim: padding longo não esconde o golpe no fim.
  const bruto = typeof texto === 'string' ? texto : '';
  const limpo = bruto.length > 5000 ? bruto.slice(0, 2500) + '\n' + bruto.slice(-2500) : bruto;
  if (!limpo.trim()) {
    return { risco: 0, nivel: 'vazio', sinais: [], veredito: 'Cole o texto da mensagem para analisar.' };
  }
  const sinais = SINAIS.filter((s) => s.padrao.test(limpo))
    .map(({ id, rotulo, detalhe, peso }) => ({ id, rotulo, detalhe, peso }));
  const risco = Math.min(100, sinais.reduce((soma, s) => soma + s.peso, 0));
  let nivel;
  let veredito;
  if (risco >= 50) {
    nivel = 'nao-pague';
    veredito = 'Não pague. Os sinais batem com o golpe do boleto falso de IPVA. Apague a mensagem e consulte o débito só no site oficial da Sefaz do seu estado, digitando o endereço.';
  } else if (risco >= 20) {
    nivel = 'suspeito';
    veredito = 'Suspeito. Não clique em nada desta mensagem: abra o site oficial da Sefaz digitando o endereço e confira o débito por placa e Renavam.';
  } else {
    nivel = 'sem-sinal';
    veredito = 'Nenhum sinal clássico encontrado neste texto — mas isso não prova que é oficial. Guia e Pix do IPVA só nascem no site da Sefaz; confira o recebedor no app do banco antes de confirmar.';
  }
  return { risco, nivel, sinais, veredito };
}

export const CHECKLIST_GUIA_OFICIAL = [
  'Digite o endereço da Sefaz do seu estado no navegador — nunca clique em link de mensagem, anúncio ou resultado patrocinado.',
  'Consulte com placa e Renavam dentro do site oficial; a guia nasce ali, não chega pronta.',
  'Antes de confirmar o Pix, confira o recebedor no app do banco: tem que ser a Secretaria da Fazenda do estado (em SP, Secretaria da Fazenda e Planejamento / Diretoria Geral de Finanças). Nome de pessoa ou empresa = pare.',
  'Confira valor, exercício (2027), placa e vencimento na guia — divergência é sinal para parar e falar com a Sefaz.',
  'No banco ou na lotérica, basta o número do Renavam: o sistema é integrado e a baixa é automática.',
  'Guarde o comprovante até o licenciamento sair e confira a baixa no canal oficial dias depois.',
  'Se já pagou um boleto falso: avise o banco imediatamente, registre boletim de ocorrência e guarde a mensagem original.',
];
