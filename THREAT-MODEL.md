# Modelo de ameaças — IPVA Certo

PWA estático e 100% local (Vite + JavaScript puro + localStorage), publicado no GitHub Pages. Não há servidor, API, conta nem dado de usuário fora do aparelho. Baseline aplicada: seção 1 (geral) + seção 3 (site estático/PWA) do documento interno de baseline de segurança dos projetos.

## 1. Ativos

- **Confiança no número exibido** — desconto, parcela e vencimento errados fazem o usuário pagar errado ou perder o desconto.
- **Integridade do código entregue** — um script adulterado poderia, por exemplo, trocar o checklist anti-golpe por instruções do golpista.
- **Dados locais** — simulações salvas (UF, final de placa, valores). A placa digitada nunca é salva nem enviada.
- **Cadeia de suprimentos** — dependências npm (só de desenvolvimento) e GitHub Actions.

## 2. Ameaças e mitigações

### 2.1 Dado de calendário inventado ou desatualizado (a ameaça central)
Calendário apresentado como oficial sem ser induz pagamento na data errada. Mitigação estrutural: a base (`src/lib/dados.js`) separa **confirmado** (com ato oficial citado) de **a verificar** (sem data nem desconto); `dataCotaUnica()` retorna `null` para UF a verificar e a interface rotula "exemplo". Testes de integridade e o fuzzing reprovam qualquer UF a verificar que retorne data. Data da conferência (13/12/2026) exibida na interface e no README.

### 2.2 XSS por entrada do usuário
Placa, valor, mensagem colada e JSON importado são entrada não confiável. Mitigação: DOM construído só com `textContent` (nenhum `innerHTML` com dado do usuário), CSP `default-src 'self'; script-src 'self'; style-src 'self'; object-src 'none'`, validação estrita na importação (campos fora do esquema são descartados), fuzzing das funções puras (A46).

### 2.3 Framing / clickjacking
GitHub Pages não permite header `frame-ancestors`, e a diretiva em `<meta>` só gera mensagem no console (baseline A39: console totalmente silencioso). Mitigação: `frame-buster.js` quebra o enquadramento em JavaScript; o workflow de uptime reprova se `frame-ancestors` aparecer na meta CSP.

### 2.4 Service worker envenenado ou cache de dado do usuário
O worker cacheia só o shell público e assets com hash (`/assets/`); simulação salva vive no localStorage e nunca entra no Cache Storage. Nome do cache versionado; worker novo assume na próxima visita (`skipWaiting` + `clients.claim`).

### 2.5 Cadeia de suprimentos
Sem dependência de runtime. DevDependencies com lockfile, `npm ci`, Socket Firewall no install, `npm audit`, Trivy, Dependency Review, SBOM CycloneDX, Dependabot semanal. Actions fixadas por SHA com `actions.lock` (inclui transitivas) verificado no CI; permissões mínimas por job; `persist-credentials: false`; timeouts em todos os jobs.

### 2.6 Segredo vazado
Gitleaks no histórico completo com trava A51 (`[extend] useDefault = true` obrigatório — sem isso o scan fica verde sem detectar nada), TruffleHog semanal, secret scanning + push protection do GitHub, pre-commit com Gitleaks.

### 2.7 Site no ar diferente do código
DAST semanal com OWASP ZAP contra o site publicado (falha com alerta HIGH), uptime horário conferindo 200 + bundle + CSP, console-check headless a cada push (A39: zero mensagens).

## 3. Fora de escopo (registrado com honestidade)

- **Autenticidade da guia do usuário**: o app ensina a conferir e analisa a mensagem, mas não valida boleto/QR Code real nem consulta a Sefaz — isso exigiria servidor e dado pessoal.
- **Canary (A49)**: tentativa única em 13/12/2026; o serviço reiniciou durante a requisição a canarytokens.org, nenhum token foi gerado ou acessado. Fica registrado para a próxima passada de auditoria em vez de travar a publicação.
- **Disponibilidade do GitHub Pages**: fora do nosso controle; o PWA instalado continua funcionando offline.

## 4. Verificação

55 testes automatizados (cálculo, integridade da base, validadores, analisador de golpe, store, adversarial), fuzzing de 2000 iterações com seed fixo, console silencioso verificado headless sobre o build, CI completo a cada push. Ver `docs/TESTE-ADVERSARIO.md` e `docs/architecture.md`.
