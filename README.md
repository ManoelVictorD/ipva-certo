# IPVA Certo — simulador IPVA 2027 por estado e final de placa

[![CI](https://github.com/ManoelVictorD/ipva-certo/actions/workflows/ci.yml/badge.svg)](https://github.com/ManoelVictorD/ipva-certo/actions/workflows/ci.yml)
[![Deploy Pages](https://github.com/ManoelVictorD/ipva-certo/actions/workflows/pages.yml/badge.svg)](https://github.com/ManoelVictorD/ipva-certo/actions/workflows/pages.yml)

**Demo:** https://manoelvictord.github.io/ipva-certo/

Janeiro chega com IPVA, IPTU, material escolar e a fatura das festas — e, junto, o golpe do boleto falso: SMS e WhatsApp com link para "pagar o IPVA com desconto", site que imita a Secretaria da Fazenda e QR Code Pix para conta de laranja.

O **IPVA Certo** resolve as duas dores num PWA gratuito, offline e sem cadastro:

1. **À vista ou parcelado?** Escolha o estado e o final da placa, informe o valor do veículo (ou o IPVA da guia) e veja: valor à vista com desconto, economia, parcelas, vencimento pelo final da placa e o **custo efetivo de parcelar** (a taxa mensal equivalente de abrir mão do desconto).
2. **É golpe?** Cole a mensagem suspeita e receba a análise dos sinais clássicos, mais o passo a passo para conferir a guia oficial — a regra de ouro: **nunca pague link de mensagem**.

## Como usar

1. Abra a [demo](https://manoelvictord.github.io/ipva-certo/) (ou instale como aplicativo — é um PWA).
2. No simulador, escolha o **estado** e o **final da placa** (ou digite a placa só para achar o final — ela não sai do aparelho).
3. Informe o **valor venal** do veículo com a alíquota do estado (pré-preenchida quando confirmada), ou o **valor cheio do IPVA** da guia.
4. Compare à vista × parcelado, salve a simulação no aparelho, imprima ou exporte em JSON.
5. Recebeu mensagem de IPVA? Cole em **Boleto falso** antes de clicar em qualquer coisa.

Tudo roda no seu aparelho: sem servidor, sem cadastro, sem rastreamento. Depois da primeira visita, funciona offline.

## Dados: o que é oficial e o que é exemplo

Conferência feita em **13/12/2026**. Só entra como **confirmado** o calendário/desconto publicado em ato oficial (decreto, portaria, instrução normativa ou comunicado da Sefaz):

| UF | Desconto à vista | Parcelas | Ato oficial |
| --- | --- | --- | --- |
| SP | 3% (janeiro, 11–22/01 por placa) | até 5x | Decreto nº 70.960, de 6/11/2026 |
| PR | 6% (12–18/01 por placa) | até 5x | Calendário da Sefa-PR, 7/12/2026 |
| GO | 8% (até 15/01) | 9–10x (dia 15) | Instrução Normativa nº 1.652/2026 |
| MS | 15% (até 28/12/2026) | até 5x | Calendário da Sefaz-MS, 1/12/2026 |
| DF | 10% (22–26/02 por placa) | até 6x | Portaria nº 832/2026 |
| PB | 10% (mês da placa) | até 3x | Portaria nº 255/2026 |
| ES | 15% (1º–8/04 por placa) | até 6x | Decreto nº 6.530-R, de 18/11/2026 |
| SE | 10% (até 31/03/2027) | ver nota no app | Diário Oficial de 24/11/2026 |
| BA | 15% (até 12/02/2027; 8% por placa) | até 5x | Portaria nº 150/2026 |
| RS | 3%/2%/1% por antecipação | até 6x | Receita Estadual do RS |

As outras 17 UFs **não tinham calendário 2027 localizado na conferência** e aparecem no app como **"exemplo / a verificar"**, fora da vitrine de dados confirmados, com parâmetros editáveis e o canal oficial para conferir. Aqui, projeção nunca vira data real — se o seu estado publicar depois, ajuste os campos com os números da guia.

### Fontes (consultadas em 13/12/2026)

- Fui Perguntar — "IPVA 2027: calendário, desconto e parcelamento por estado" (regras oficiais publicadas até 07/12/2026): https://www.fuiperguntar.com.br/blog/ipva-2027-calendario-desconto-parcelamento-estados
- Money Hoje — "IPVA 2027 por estado — prazos e final da placa" (confirmado até 11/12/2026, com o documento do governo de cada UF): https://www.moneyhoje.com/guias/ipva-2027-consulta-calendario-pagamento-estados
- Sem Parar — "IPVA 2027 e 2026: calendário, alíquotas e descontos por estado" (alíquotas em lei, conferido em 16/11/2026): https://www.semparar.com.br/ipva — e a página de MG (calendário ainda não publicado em 07/12/2026): https://blog.semparar.com.br/ipva-2027-minas-gerais-mg/

## Limites honestos

- Simulação informativa, **sem vínculo com nenhuma Secretaria da Fazenda**. Valor venal, alíquota da sua categoria, benefícios (Bom Pagador, Bom Motorista, Bom Cidadão, Nota Goiana), taxas e multas só a guia oficial confirma.
- Datas das parcelas seguintes ao primeiro vencimento são estimadas pelo mesmo dia do mês (próximo dia útil em fim de semana); feriado estadual pode deslocar — confira na guia.
- O analisador de mensagem aponta sinais clássicos de golpe; ausência de sinal **não** prova que a mensagem é oficial.
- Carros de passeio, caminhonetes e mistos com 20 anos ou mais não pagam IPVA (EC nº 137/2025); alguns estados isentam antes (ES: mais de 15 anos).

## Desenvolvimento

Requer Node.js 24.24.0 ou superior (patch de segurança vigente).

```bash
npm ci
npm run dev      # desenvolvimento
npm test         # 55 testes (Vitest)
npm run fuzz     # fuzzing das funções puras (2000 iterações, seed fixo)
npm run build    # build de produção (dist/)
npm run console-check -- http://127.0.0.1:4173/   # console silencioso (A39)
```

Estrutura: `src/lib/dados.js` (base por UF com fonte e data), `calculo.js` (matemática em centavos + taxa equivalente), `validators.js` (placa/valor), `golpe.js` (analisador anti-boleto-falso), `store.js` (localStorage), `src/main.js` (interface). Sem dependência de runtime.

## Segurança

PWA 100% local: CSP restritiva, DOM via `textContent` (dado do usuário nunca vira HTML), service worker que só cacheia o shell público, CI com testes, fuzzing, Gitleaks (trava A51), TruffleHog, Semgrep, CodeQL, Trivy, ZAP, OSSF Scorecard, SBOM e console silencioso. Detalhes em [THREAT-MODEL.md](THREAT-MODEL.md) e [SECURITY.md](SECURITY.md).

- **Canary token (A49):** tripwire de detecção — https://canarytokens.com/articles/static/0u3kh54aqb2rxazv72wlwdftr/contact.php — se alguém acessar essa URL, um alerta vai para o e-mail de monitoramento do mantenedor. Tipo URL, nunca credencial; a URL nunca é acessada por nós.

## Licença

MIT — ver [LICENSE](LICENSE).


Matriz de camadas de testes (baseline A65): [docs/MATRIZ-TESTES.md](docs/MATRIZ-TESTES.md).
