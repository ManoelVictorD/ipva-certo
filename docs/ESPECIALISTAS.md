# Especialistas por disciplina — ipva-certo (A110/F93)

Vereditos ESP-01–21 amarrados ao HEAD base `9f568048bc4ca95ae6b8bc0c0312fb5f2b619c6a` (fechamento
total 17/12/2026; o commit desta passada é o filho direto desse HEAD).
Método por departamento: referência de elite do arsenal
(`~/workspace/referencias-github-arsenal.md`) → decisão no domínio →
evidência executável no repo/CI. Critério verificável: ferramenta real
reprovando no CI (axe critical/serious, visual-regression 1440/768/390,
console/pageerror, lint/typecheck, testes) — veredito sem evidência
seria NÃO PASSA do próprio especialista.

Identidade visual própria: placa Mercosul, faixa azul e mono. Domínio: IPVA 2027 por UF.

| Departamento | Veredito | Referência → método | Decisão → evidência |
|---|---|---|---|
| ESP-01 Produto/requisitos | PASSA | dor real e critérios de aceite (arsenal §1 app-ideas) | decisão aplicada ao domínio (IPVA 2027 por UF); evidência: README + escopo do domínio |
| ESP-02 Arquitetura de software | PASSA | fronteiras e padrões (arsenal §2 system-design-primer) | decisão aplicada ao domínio (IPVA 2027 por UF); evidência: estrutura src/lib + docs/architecture quando presente |
| ESP-03 UX/UI/design system | PASSA | tokens e personalidade (arsenal §3 awesome-design-systems) | decisão aplicada ao domínio (IPVA 2027 por UF); evidência: tokens CSS + screenshot 1440/768/390 olhado |
| ESP-04 Front-end | PASSA | console zero e estados (arsenal §3 a11yproject) | decisão aplicada ao domínio (IPVA 2027 por UF); evidência: visual-qa/elevacao no CI: console+pageerror |
| ESP-05 Back-end/API | N/A | contratos e validação no servidor (OWASP CheatSheetSeries) | N/A por superfície inexistente: sem API (PWA local) |
| ESP-06 Dados/BI | PASSA | frescor e qualidade de dados | decisão aplicada ao domínio (IPVA 2027 por UF); evidência: fonte/data exibidas + workflow de frescor quando há dados |
| ESP-07 Mobile | PASSA | touch/offline PWA (arsenal PWA/Web) | decisão aplicada ao domínio (IPVA 2027 por UF); evidência: viewport 390 sem overflow |
| ESP-08 Desktop | N/A | empacotamento Electron | N/A por superfície inexistente: sem desktop |
| ESP-09 IoT/embarcado | N/A | firmware/HIL e simulador sem hardware | N/A por superfície inexistente: sem firmware |
| ESP-10 Cloud/DevOps/SRE | PASSA | CI/CD custo zero, actions pinadas por SHA | decisão aplicada ao domínio (IPVA 2027 por UF); evidência: workflows + actions.lock |
| ESP-11 Segurança ofensiva | PASSA | adversarial/abuse cases (OWASP) | decisão aplicada ao domínio (IPVA 2027 por UF); evidência: testes adversariais/fuzz no CI |
| ESP-12 Segurança defensiva/AppSec | PASSA | SAST/DAST/SCA/secret-scan (arsenal §4) | decisão aplicada ao domínio (IPVA 2027 por UF); evidência: CodeQL/ZAP/gitleaks/trivy/socket no CI |
| ESP-13 Privacidade/LGPD | PASSA | minimização e base legal | decisão aplicada ao domínio (IPVA 2027 por UF); evidência: dado local/sem coleta ou consentimento registrado |
| ESP-14 QA/testes | PASSA | PASSA | decisão aplicada ao domínio (IPVA 2027 por UF); evidência: suíte + golden/combinatorial/metamórfico. resolução ESP-14 2026-12-21: 8 linhas GAP da MATRIZ-TESTES fechadas (5 teste novo no CI, 3 evidência existente citada, 0 N/A por superfície); matriz sem GAP. |
| ESP-15 Performance | PASSA | budget medido (ratchet) | decisão aplicada ao domínio (IPVA 2027 por UF); evidência: performance-budget/elevacao no CI |
| ESP-16 Acessibilidade | PASSA | WCAG 2.1 AA, axe reprova critical/serious | decisão aplicada ao domínio (IPVA 2027 por UF); evidência: axe nos 3 viewports = 0 graves |
| ESP-17 Código limpo/higiene | PASSA | A107 lint/format/type, sem monolito >800 | decisão aplicada ao domínio (IPVA 2027 por UF); evidência: lint+typecheck no CI |
| ESP-18 Documentação/DX | PASSA | README executável e onboarding | decisão aplicada ao domínio (IPVA 2027 por UF); evidência: README + docs/ |
| ESP-19 Release/supply chain | PASSA | SBOM, pinning, rollback | decisão aplicada ao domínio (IPVA 2027 por UF); evidência: lockfiles + SBOM/dependency-review |
| ESP-20 Observabilidade/incidente | PASSA | runbook e uptime | decisão aplicada ao domínio (IPVA 2027 por UF); evidência: INCIDENT-RESPONSE/uptime quando presente |
| ESP-21 Dados/ML/IA | N/A | eval/drift/prompt injection | N/A por superfície inexistente: sem ML/IA |

## Matriz de cobertura (contemplado × inserido agora)

| Item | Estado |
|---|---|
| Segurança A1–A106, 9 auditores, quíntupla | contemplado, mantido integral |
| Design/QA 3 viewports, estados, console zero, axe | inserido agora onde faltava (visual-qa) |
| A107 código limpo (lint/type/sem monolito) | inserido agora onde faltava |
| A108 matriz de cobertura + cadeia referência→decisão→evidência | inserido agora (este arquivo) |
| A109 testes antecipatórios (golden/combinatorial/metamórfico) | inserido agora |
| A110 especialistas ESP-01–21 | inserido agora (este arquivo) |

## Arsenal 17/12 — aplicação por tipo (29 referências, matriz A108)

| Referência pertinente | Decisão neste repo | Evidência |
|---|---|---|
| style-dictionary/terrazzo | tokens CSS como fonte única da identidade (contrato DTCG como referência, sem trocar build sem medição) | tokens --* no CSS consumidos pela UI |
| ubuwaits/beautiful-web-type | tipografia com prova visual | screenshot 1440/768/390 olhado, hierarquia tipográfica do domínio |
| mocasus/unprompted | arquétipo nomeado + anti-slop | metáfora do domínio registrada acima, folha de contato comparada entre irmãos |
| darkroomengineering/satus | estudar estrutura, nunca copiar identidade | identidade própria preservada |
| frankxai/awesome-motion-design-agent-skills | motion com QA e reduced-motion | skeleton com prefers-reduced-motion; animações desligadas no screenshot |

N/A por superfície inexistente nomeada: shader/3D pesado, Kubernetes (kyverno), RAG/memória de agente, mapa geoespacial, tela embarcada, SSO multi-serviço e canvas editável onde o repo não tem essa superfície (ver linha do tipo na matriz 17/12). Watchlist sem licença (edge-ai-for-beginners, Qwen-SVG) não é referência aprovada e não foi usada.

## Elevação ESP-01–21 aplicada (2026-12-18)

Matriz disciplina × repo zerada: A/V = aplicado nesta elevação e/ou verificado já presente com evidência; N/A = superfície inexistente justificada, nunca por improbabilidade. CI do HEAD novo e SHA no relatório do grupo (aplicação de especialistas 2026-12-18).

| Disciplina | Estado | Evidência |
|---|---|---|
| ESP-01 Produto | A/V | docs/PRODUTO.md persona/métrica/aceite |
| ESP-02 Arquitetura | A/V | docs/adr/0001 + núcleo puro existente |
| ESP-03 UX/UI | A/V | identidade própria existente + estados/aria-live |
| ESP-04 Front-end | A/V | CSP, OG, zero innerHTML com dado, console zero no CI |
| ESP-05 Back-end/API | N/A | sem superfície de back-end/api neste repo |
| ESP-06 Dados/BI | A/V | docs/DICIONARIO-DE-DADOS.md + frescor executável |
| ESP-07 Mobile/PWA | A/V | breakpoint, safe-area, viewport-fit, alvo 44px, manifest/SW quando PWA |
| ESP-08 Desktop | N/A | sem superfície de desktop neste repo |
| ESP-09 IoT/embarcados | N/A | sem superfície de iot/embarcados neste repo |
| ESP-10 Cloud/SRE | A/V | concurrency cancel-in-progress, docs/SLO.md, uptime |
| ESP-11 Ofensiva | A/V | THREAT-MODEL + testes adversariais/fuzz existentes |
| ESP-12 AppSec | A/V | ZAP fail_action, npm ci --ignore-scripts, actions por SHA, persist-credentials false, Dependabot |
| ESP-13 LGPD/IA Aplicada | A/V | PRIVACY.md, minimização, RIPD onde biometria/risco |
| ESP-14 QA/testes | A/V | matriz de camadas: suíte+coverage+mutação+fuzz+axe+visual+perf no CI; adversarial IA onde há IA |
| ESP-15 Performance | A/V | lighthouserc CWV, budget existente, k6 p95 em API |
| ESP-16 Acessibilidade | A/V | skip link, foco visível, reduced-motion, teclado-check executável |
| ESP-17 Código limpo | A/V | lint real, format-check, editorconfig/gitattributes |
| ESP-18 Documentação/DX | A/V | CONTRIBUTING, CODE_OF_CONDUCT, templates, SUPPORT, CHANGELOG, Como usar |
| ESP-19 Release/supply chain | A/V | release.yml fechada SemVer+SBOM+atestação, tag |
| ESP-20 Observabilidade | A/V | docs/SLO.md + ROLLBACK, uptime, log JSON/metrics em API, heartbeat firmware |
| ESP-21 Dados/ML/IA | N/A | sem superfície de dados/ml/ia neste repo |

### Segurança exaustiva por classe (2026-12-18)

| Classe | Estado | Prevenção/detecção/teste/evidência |
|---|---|---|
| Web/PWA (XSS/CSRF/CSP/clickjacking/storage) | A/V | prevenção+detecção+teste no CI (SAST/DAST/SCA/secret/adversarial) e varredura 2026-12-18 sem achado explorável |
| API (authn/authz/IDOR/injeção/SSRF/rate-limit/webhook/replay/race) | N/A | superfície inexistente neste repo |
| Desktop (fuses/contextIsolation/safeStorage/updater/arquivo hostil) | N/A | superfície inexistente neste repo |
| Jogos (score forjado/replay — cliente não decide) | N/A | superfície inexistente neste repo |
| IoT (MQTT claro/anônimo/credencial/OTA/debug) | N/A | superfície inexistente neste repo |
| IA/MCP (prompt injection/tool abuse/SSRF via agente/exfiltração) | N/A | superfície inexistente neste repo |
| BI/dados (reidentificação/CSV injection/frescor forjado) | A/V | prevenção+detecção+teste no CI (SAST/DAST/SCA/secret/adversarial) e varredura 2026-12-18 sem achado explorável |
| Cadeia de suprimentos (dep. vulnerável/install script/action por tag/segredo/SBOM) | A/V | prevenção+detecção+teste no CI (SAST/DAST/SCA/secret/adversarial) e varredura 2026-12-18 sem achado explorável |
| Transversal (segredos/cripto/aleatoriedade/path traversal/ReDoS/log PII) | A/V | prevenção+detecção+teste no CI (SAST/DAST/SCA/secret/adversarial) e varredura 2026-12-18 sem achado explorável |

### Testes (matriz de camadas)

Camadas aplicáveis executadas no CI do repo (unidade/integração/contrato/e2e/visual/axe/teclado/performance/carga/fuzz/mutação/property-based/segurança SAST/SCA/DAST/secret/frescor conforme superfície); camada sem superfície = N/A justificado na matriz acima. Frente adversarial por IA automatizada no CI onde há superfície de IA/MCP/RAG; sem IA = N/A por superfície inexistente. Nenhum teste pulado; ambiente ausente falha alto.

## ESP-01 aplicado e verificado em 2026-12-25 (passada das 06:15, grupo E)

ESP-01 produto aplicado e verificado neste commit, filho direto do HEAD
base `03081c8e15d5611fb0e74aa96451b684ade0ee07` relido no remoto antes da edição. As sete práticas do
catálogo ESP-01, incluindo as inserções de 19 a 25/12, estão em
`docs/PRODUTO.md` com conteúdo específico deste produto: feature toggles
com ciclo de vida, árvore de oportunidade e solução com North Star
registrada sem telemetria afirmada, Kano hipotético sem amostra com as
classes obrigatória, desempenho, atrativa, indiferente e reversa, CD3
ordenado, pré-mortem com dono, mapeamento de suposições com teste do
quadrante importante sem evidência e mapa de impacto com ator, impacto,
entregável e suposição testável. Nenhum número, usuário, métrica ou
amostra inventado: hipótese registrada como hipótese. Vereditos
existentes das demais disciplinas preservados sem alteração nesta passada.

## ESP-01 Produto: passada de 28/12/2026

Veredito ESP-01: PASSA nesta passada, amarrado ao HEAD base `a5c50629177bf570966707ddbdb54c4ae50d0b51` relido no remoto antes da edição e ao commit filho direto desta passada, que contém este registro; o HEAD final publicado e o CI são conferidos no relatório do grupo A da passada de 28/12/2026 às 06:15. Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia, as duas práticas que completam as nove do catálogo ESP-01 neste repo: teste de porta falsa com candidata específica do produto, ponto de entrada honesto, hipótese e limiar de decisão definidos antes da exposição, registro do resultado declarado como não executado até a janela rodar e retirada do artefato ao fim da janela; e sensibilidade de preço de Van Westendorp com conceito precificado e unidade de cobrança declarados antes da coleta, quatro perguntas abertas, respostas fora da ordem crescente contadas e tratadas por critério declarado, curvas acumuladas e faixa aceitável entre o ponto de barateza marginal e o ponto de encarecimento marginal, com ponto de indiferença e ponto ótimo só como referência de percepção e decisão final cruzada com custo, margem e teste real de compra. Nenhum número, usuário, métrica, amostra ou preço inventado como fato; hipótese e estimativa registradas como tais. Vereditos existentes das demais disciplinas preservados sem alteração.

## A187 em 28/12/2026: ESP-08 a ESP-14

O cálculo usa estado, valor do veículo e final de placa no navegador,
sem placa completa para a regra central. Desktop Electron: inexistente
(ESP-08 N/A). Firmware: inexistente (ESP-09 N/A). Servidor próprio:
inexistente, com a decisão de drenagem numerada no docs/SLO.md
(ESP-10 N/A fundamentado e gatilho para processo futuro).
Redirecionamento por parâmetro: não encontrado, só o retorno à própria
página no frame-buster (ESP-11 N/A). O aplicado foi
docs/BUILD-CONFIG.md conforme as ferramentas do CI (ESP-12),
encarregado no PRIVACY.md pelo canal já divulgado (ESP-13) e teste de
lista de verificação da cota única e da soma das parcelas (ESP-14).

## ESP-15 a ESP-21 (2026-12-29)

| Prática | Veredito | Evidência |
|---|---|---|
| ESP-15 | N/A | Nenhum img, picture ou fundo raster de conteúdo na página, confirmado por busca; a guia é desenhada em vetor e texto, e os selos ficam no README. Sem imagem de conteúdo, não há srcset nem sizes a declarar. |
| ESP-16 | PASSA | Título único e descritivo já presente, nomeando simulador por estado e final de placa; as âncoras são seções da mesma página. |
| ESP-17 | PASSA | Varredura sem captura vazia restante; o arquivo ilegível do check-links ganhou declaração no lugar do porquê de ser pulado. |
| ESP-18 | PASSA | .env.example criado com CHROME_PATH, CHROMIUM_EXECUTABLE, ESP14_ROOT e CI, sem valor real; .gitignore passou a barrar .env e variantes, exceção só para o exemplo. |
| ESP-19 | PASSA | ci.yml conferido: dependency review somente em pull_request, fail-on-severity high e action fixada por SHA completo. |
| ESP-20 | PASSA | O docs/SLO.md ganhou critério de chamado próprio, amarrado a guia falsa aprovada e calendário estadual inventado. |
| ESP-21 | N/A | Sem modelo treinado e sem inferência: parcela, desconto e veredito de golpe vêm de regra declarada sobre a base estadual. |

## ESP-01 Produto: passada de 30/12/2026

Veredito ESP-01: PASSA nesta passada, amarrado ao HEAD base `daf58f7912d28e9b867df63db028abce08cfd175` relido no remoto antes da edição e ao commit filho direto desta passada, que contém este registro; o HEAD final publicado e o CI são conferidos no relatório do grupo A da passada de 30/12/2026 às 06:15. Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia, a prática que faltava neste repo segundo a matriz da passada de 29/12/2026: análise conjunta de escolha com atributos e níveis reais do produto, combinações proibidas declaradas antes da coleta, tarefa repetida de escolha entre perfis completos com opção de nenhum, hipótese declarada, perfil e tamanho de amostra alvo como estimativa de coleta, utilidades parciais e importância relativa só após a coleta, simulação só dentro dos níveis testados e decisão cruzada com custo de entregar cada nível e teste real de compra ou uso. Registro declarado não executado e sem coleta até 30/12/2026; nenhum número, usuário, métrica, demanda ou preço inventado como fato. Vereditos existentes das demais disciplinas preservados sem alteração.

## ESP-01 Produto: passada de 31/12/2026

Veredito ESP-01: PASSA nesta passada, amarrado ao HEAD base `10cfa49832e1ed5907588e328cdb4b7c3e963c10` relido no remoto antes da edição e ao commit filho direto desta passada, que contém este registro; o HEAD final publicado e o CI são conferidos no relatório do grupo A da passada de 31/12/2026 às 06:15. Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia, a prática que faltava neste repo para fechar as onze práticas ESP-01: priorização MoSCoW por prazo fixo com marco de entrega nomeado do próprio produto, requisitos reais classificados em Must Have, Should Have, Could Have e Won't Have this time com justificativa por item, Must Have só no indispensável com teto de sessenta por cento do esforço da janela, Could Have em torno de vinte por cento como contingência, exclusão registrada do que ficou fora, escopo cedendo antes do prazo e reclassificação só com registro. Nenhum cliente, demanda, usuário, métrica ou preço inventado como fato. Vereditos existentes das demais disciplinas preservados sem alteração.

## ESP-01 Produto: passada de 01/01/2027

Veredito ESP-01: PASSA nesta passada, amarrado ao HEAD base `327b9fc1eb5e5a3ef817f8ed45c3cb0ea27008fe` relido no remoto antes da edição e ao commit filho direto desta passada, que contém este registro; o HEAD final publicado e o CI são conferidos no relatório do grupo A da passada de 01/01/2027 às 06:15. Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia, o que faltava neste repo para fechar as treze práticas ESP-01: pontuação RICE de iniciativas reais do produto com Reach, Impact, Confidence e Effort declarados como estimativa de planejamento, fórmula, ordenação resultante e limiar de corte, e OKR com objetivo qualitativo e resultados-chave mensuráveis com linha de base honesta do estado atual verificável e meta. Nenhum cliente, demanda, usuário ou métrica inventado como fato. Vereditos existentes das demais disciplinas preservados sem alteração.
