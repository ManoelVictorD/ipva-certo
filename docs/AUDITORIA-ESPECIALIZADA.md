# Auditoria especializada — ondas de design 2026-12-16

Registro por projeto dos vereditos AUD-01..AUD-09 (auditores especializados,
ordem do Manoel 2026-12-16 11:29–11:37: reprova e corrige na mesma passada,
tolerância zero). Evidência visual (screenshot antes/depois desktop, tablet
e mobile, olhados com rubrica) arquivada no workspace do programa
(`hidden_files/design-2026-12-16/ipva-certo/`).

## Onda 1 — erro corrigido em 2026-12-16

Erro: família gêmea: mesmo esqueleto visual dos pares, só mudava a cor
Correção: camada de personalidade própria (placa Mercosul): tipografia, forma, textura e motivo do domínio
Regressão: tests/test_design_personalidade.py ou design-personalidade.test.*

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | NÃO PASSA — onda 2/3 | Arquétipo ainda é o esqueleto repetido do acervo; personalidade distinta é a onda 2 (famílias gêmeas) e a elevação ao teto é a onda 3, com dono e contagem no registro de ondas. Não declarado impecável. |
| AUD-02 Layout visual | PASSA (onda 1) | Screenshot antes/depois nos 3 tamanhos olhado; asserções: sem sobreposição, sem fora de card, sem corte, overflow horizontal zero nos 3 tamanhos. |
| AUD-03 UX/responsivo | NÃO PASSA — onda 3 | Responsivo sem quebra após a correção, mas navegação/imersão próprias são a onda 3. |
| AUD-04 Acessibilidade/performance | PASSA (onda 1) | Sem violação nova introduzida; ferramentas do repo (axe/console) verdes no CI. |
| AUD-05 Front-end/console | PASSA (onda 1) | Console zero nos 3 tamanhos na captura pós-correção; regressão nomeada pelo erro real. |
| AUD-06 Back-end/dados/segurança | PASSA (onda 1) | Sem mudança de contrato/dado; suíte do repo verde. |
| AUD-07 Full stack | PASSA (onda 1) | Fluxo principal exercitado na captura; suíte verde. |
| AUD-08 Arsenal aplicado | NÃO PASSA — onda 3 | Elo referência→decisão→evidência entra com a direção de arte da onda 3. |
| AUD-09 Cético | PASSA (onda 1) | Re-captura pós-correção conferida contra o erro nomeado; nenhum PASSA acima sem evidência. |

## Fechamento ondas 1–3 — AUD-01/03/08 (16/12/2026)

Base auditada: HEAD `30113c8` (relido ao vivo antes deste commit de
fechamento). Folha de contato comparativa nova das 86 interfaces
(desktop+mobile, folha 05) olhada item a item; vizinhos mais
parecidos e diferenciação em `docs/DESIGN.md`.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Motivo próprio (placa Mercosul) na folha de contato 05; vizinhos nomeados em `docs/DESIGN.md` com diferenciação de motivo/composição/cabeçalho; sem hero gradiente genérico nem emoji-iconografia como estrutura. |
| AUD-03 UX/responsivo | PASSA | Roteiro nos 3 viewports (carga, foco de teclado, rolagem e retorno): desktop: HTTP 200, 35 elementos interativos, foco de teclado em A:Simulador, overflow 0px, erros de console 0; tablet: HTTP 200, 35 elementos interativos, foco de teclado em A:Simulador, overflow 0px, erros de console 0; mobile: HTTP 200, 35 elementos interativos, foco de teclado em A:Simulador, overflow 0px, erros de console 0. Captura pós-correção: desktop: overflow 0px, erros de console 0; tablet: overflow 0px, erros de console 0; mobile: overflow 0px, erros de console 0. |
| AUD-08 Arsenal aplicado | PASSA | Cadeia referência→decisão→evidência em `docs/DESIGN.md` (baseline A92–A106, WCAG 2.2 AA, material do domínio; dashboard genérico rejeitado com motivo). |

## Auditoria especializada de 2026-12-19 (correção na mesma passada)

Auditores: AUD-04 (acessibilidade) e AUD-05 (console e CSP). HEAD base
auditado: d09e1c0e8f0dee4959be48e0bcdaffbfd630a207.

Erros: axe serious scrollable-region-focusable x2 nas tabelas do
calendário em mobile e erro de console por bloco de estilo inline
bloqueado pela CSP style-src self, que também deixava o link de pular
para o conteúdo e o título oculto visíveis no topo da página.

Correção: as duas regiões roláveis ganharam tabindex 0, role region e
aria-label descritivo. As regras do bloco inline foram movidas para a
folha externa src/styles.css, sem afrouxar a CSP, e a regra que
tornava a própria tabela rolável no mobile foi retirada porque quem
rola é a região focável que a envolve. O título oculto duplicado fora
de landmark foi removido, pois o hero já tem o h1 da página. O main
ganhou altura mínima de uma tela e o selo de rede ganhou largura
reservada, causas do CLS acima de 0,1 medido localmente sem
interceptação. Teste de regressão nomeado pelos erros em
tests/auditoria-2026-12-19-scrollable-csp.test.js.

Evidência: antes, violações axe e erro CSP na captura ao vivo, com
link de pular e título visíveis no screenshot. Depois, servindo o
snapshot localmente sem interceptação: axe zero, nenhum erro CSP de
console e CLS 0,000 nos três viewports, screenshots olhados sem
sobreposição, corte ou informação fora de card. Os 404 locais são
artefato de servir a raiz do repositório, onde frame-buster.js e
sw.js vivem em public e só vão para a raiz no build. Suíte local
completa verde: 99 testes em 11 arquivos.

## Onda G4 2026-12-19 — classes novas (gh-workflows-ativos)

- Causa/correcao: workflow CI estava disabled_manually e foi reativado via API (PUT actions/workflows/<id>/enable) antes deste push; preventivo race de caminho em scripts/format-check.mjs, scripts/lint-real.mjs: Dirent (withFileTypes), symlink nao seguido, leitura por fd com fstatSync/O_NOFOLLOW, mesmo comportamento e saida (format ok: 74 arquivos; lint ok: 31 arquivos).
- Verificacao: diff conferido arquivo a arquivo, scripts alterados executados localmente quando aplicavel e CI no HEAD deste commit acompanhado ate concluir; alertas CodeQL nao-Scorecard abertos conferidos apos o run.
- AUD-01..09: PASSA na ultima ocorrencia registrada (auditoria de 2026-12-19), sem regressao introduzida por esta correcao.

## Auditoria especializada — 2026-12-22 05:30 (AUD-02 layout, Frente D)

Achado da captura (links da navegacao fixa sobre botoes do hero em 1280px)
confirmado como artefato, com prova: no estado inicial sem rolagem nao ha
nenhuma sobreposicao real em 320/390/430/768/1024/1280/1440px; a captura
mede durante a volta suave ao topo (scroll-behavior:smooth), com scrollY
ainda em 1186 em 1280px, e o cabecalho sticky sobre conteudo ja rolado e o
comportamento normal dele. Replica do metodo da captura e rolagem ate o
fim re-medidas localmente: so pares cabecalho-sticky x conteudo rolado.

Correcao aplicada na mesma passada no defeito real vizinho medido ao
exercitar a navegacao: clicar em Simulador/Calendario/Boleto falso/Salvas/
Fontes parava com o titulo da secao escondido sob o cabecalho sticky
(tituloTop=0 contra headerBottom=63 em 1280px e 224 em 390px), sem
scroll-padding-top. Correcao: html scroll-padding-top por faixa
acompanhando a altura medida do cabecalho (76px; 116px ate 1023px; 232px
ate 760px, faixa em que o cabecalho chega a 218px em 520px; 296px ate
480px, cabecalho de 270px em 320px). Re-verificacao clicando nas 5
ancoras em 320/390/430/520/560/768/1280px: titulo sempre abaixo do
cabecalho (sobHeader=false em todas). Regressao nomeada em
tests/interface-regressao.test.js ("AUD-02 regressao 22/12: ancora nao
esconde titulo sob o cabecalho"). Suite local: vitest 110 passed
(13 arquivos); overflowX=0 nas 7 larguras re-medidas.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-02 Layout visual | PASSA | Hero sem colisao no estado inicial (artefato da volta suave provado); ancora sob cabecalho corrigida e re-verificada em 7 larguras. |
| AUD-09 Cético independente | PASSA | Medicao inicial/fim/replica separadas por scrollY e clique real nas ancoras antes/depois. |

## Re-verificação cética: auditoria quíntupla 2026-12-22 (frente A)

Motivo do registro: a linha de veredito da seção de 2026-12-22 05:30 não
trazia número, caminho ou hash, e o detector mecânico da passada 1 da
quíntupla leu disciplina mais evidência como falso no HEAD 9f4511bc45ce.
A correção alegada foi re-verificada do zero tentando refutar, sobre o
HEAD remoto relido via API antes de editar (9f4511bc45ce, igual ao da
passada 1; snapshot local sincronizado com backup nomeado antes da
edição).

Tentativas de refutação e resultado:

1. Declaração posterior sobrescrevendo o scroll-padding-top: busca em
   src/styles.css achou só as 4 declarações da correção, linhas 310 a
   313 (76px; 116px até 1023px; 232px até 760px; 296px até 480px), e
   nenhum scroll-margin em seção alguma. O html mantém scroll-behavior
   smooth, com auto sob prefers-reduced-motion. Refutação não
   prosperou.
2. Regressão alegada inexistente ou frouxa: tests/interface-regressao.test.js
   linhas 19 a 26 traz o describe nomeado da regressão de 22/12 com 4
   asserções, uma por faixa, lendo src/styles.css real. Confere com a
   fonte, faixa a faixa e valor a valor.
3. Correção já ao vivo: Pages respondeu 200, mas o CSS servido ainda é
   assets/index-Dxr7YuW-.css (8382 bytes) sem nenhuma ocorrência de
   scroll-padding-top. O conteúdo novo não está confirmado ao vivo
   porque o Deploy Pages do HEAD segue em fila. Registrado como fila,
   sem declarar conformidade do ao vivo.
4. CI do HEAD 9f4511bc45ce relido via API: 6 runs, 1 completed success
   (Trava do canário A49) e 5 queued (Deploy Pages, pre-commit,
   Scorecard, Secret scan TruffleHog e CI), nenhum failure. Fila
   registrada com prova, conformidade do CI não declarada enquanto a
   fila não zerar.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-09 Cético independente | PASSA | Refutação tentada e segunda verificação em 2026-12-22 sobre o HEAD 9f4511bc45ce: 4 faixas de scroll-padding-top em src/styles.css linhas 310 a 313 (76px, 116px, 232px, 296px) sem declaração posterior nem scroll-margin; regressão com 4 asserções em tests/interface-regressao.test.js linhas 19 a 26; Pages ao vivo ainda no CSS antigo index-Dxr7YuW-.css sem scroll-padding-top e 5 runs em fila entre 6 sem failure, fila registrada sem declarar conformidade. |

## Correcao CI 2026-12-22 (Frente F, quintupla passada 5)

Run 51033931788 no HEAD 8ff9cad reprovou no job lint + testes + build, step
Lint de design (A160, tokens): src/styles.css, espaco, 76px com 1 ocorrencia
e baseline permitindo 0. Causa: o scroll-padding-top da correcao AUD-02
entrou com valor cru fora de token (as faixas em @media nao eram contadas
porque a linha de @media e ignorada pelo lint). Correcao na raiz, sem
mexer na baseline: token --ancora-topo definido no :root (76px) e
redefinido por faixa (116px ate 1023px, 232px ate 760px, 296px ate 480px),
com html usando var(--ancora-topo). Valores e comportamento identicos.
Regressao nomeada atualizada em tests/interface-regressao.test.js.
Verificacao local: design-lint OK (184 valores crus dentro da baseline,
nenhum novo), lint, typecheck, format-check, build e vitest 110 passed.
