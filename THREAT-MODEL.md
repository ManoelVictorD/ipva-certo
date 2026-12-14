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

- **Canary token (A49) PLANTADA 13/12/2026:** https://canarytokens.com/articles/static/0u3kh54aqb2rxazv72wlwdftr/contact.php — alerta para o e-mail de monitoramento do mantenedor se acessada. Tipo URL (nunca credencial); nunca acessada por nós.

## 4. Verificação

55 testes automatizados (cálculo, integridade da base, validadores, analisador de golpe, store, adversarial), fuzzing de 2000 iterações com seed fixo, console silencioso verificado headless sobre o build, CI completo a cada push. Ver `docs/TESTE-ADVERSARIO.md` e `docs/architecture.md`.

## Cobertura por catálogo de ameaças (A57–A64) — 13/12/2026

Fechamento da auditoria integral: cobertura declarada **por catálogo e por
superfície**, nunca absoluta. Catálogos: OWASP Top10 2025/ASVS 5/API 2023/
LLM+Agentic 2026/MCP, MITRE ATT&CK/ATLAS, CWE Top25 2025, NIST CSF2/SSDF/
AI RMF, CIS v8.1, CISA KEV, STRIDE/LINDDUN, SLSA v1.2, LGPD/ANPD.
Superfície deste repo: web.
Nível ASVS (A58): L1 aplicável (estático/sem login). Achado mapeia ASVS+OWASP+CWE.
Evidência automatizada presente: Gitleaks+TruffleHog `--results=verified,unknown` (action injeta `--fail`; repetir a flag quebra o CLI — provado em log 13/12); SBOM CycloneDX em CI; ZAP baseline agendado; uptime horário Pages (A28); console silencioso A39 em CI.
KEV∩inventário (A60): catálogo CISA KEV 2026.12.11 (11/12/2026) × alertas
Dependabot abertos = **0 matches** em 13/12/2026 (alertas abertos: 0).
SLSA (A61): sem release pública binária: N/A registrado (A61); SBOM em CI cobre o inventário. LLM/agente (A59): sem LLM/agente/MCP neste repo: linhas 14–17/36–37 N/A por superfície (A59).
Humano (A63): callback em número conhecido + dupla aprovação para mudança
sensível; voz/vídeo/rosto não autenticam. Resposta (A64): plano em
`INCIDENT-RESPONSE.md`; tabletop simulado registrado em 13/12/2026,
próximo trimestral até 2027-03-13; restore drill onde houver dados
persistentes (ver exceções/gatilhos neste documento, se houver).
Toda vulnerabilidade, ainda que improvável, entra na matriz ou é N/A por
superfície inexistente — probabilidade baixa nunca exclui ameaça.

| # | Ameaça (catálogo) | Aplicação | Prevenção/detecção/teste/evidência ou motivo do N/A |
|---|---|---|---|
| 1 | Broken Access Control/IDOR/BOLA | N/A | superfície inexistente neste repo (auth/backend) — nunca por improbabilidade |
| 2 | Misconfiguration/headers/CSP | aplicável | controles da baseline + evidência em CI (ver acima) |
| 3 | Supply chain/pacote malicioso | aplicável | controles da baseline + evidência em CI (ver acima) |
| 4 | Injection | N/A | superfície inexistente neste repo (backend/ia/mcp) — nunca por improbabilidade |
| 5 | XSS | aplicável | controles da baseline + evidência em CI (ver acima) |
| 6 | SSRF | N/A | superfície inexistente neste repo (backend/mcp) — nunca por improbabilidade |
| 7 | Auth quebrada/credential stuffing | N/A | superfície inexistente neste repo (auth) — nunca por improbabilidade |
| 8 | Phishing/deepfake IA (humano) | aplicável | controles da baseline + evidência em CI (ver acima) |
| 9 | Segredo vazado | aplicável | controles da baseline + evidência em CI (ver acima) |
| 10 | Crypto fraca/JWT | N/A | superfície inexistente neste repo (auth/backend) — nunca por improbabilidade |
| 11 | Desserialização/upload/path traversal | aplicável | importação JSON local é desserialização não confiável: teto 200k, normalização estrita campo a campo, teto 50 itens (`src/lib/store.js:19-79`); teste: `tests/store-adversarial.test.js` + fuzz |
| 12 | XXE/zip-slip | N/A | superfície inexistente neste repo (backend/desktop) — nunca por improbabilidade |
| 13 | Rate limit/custo/DoS | N/A | superfície inexistente neste repo (backend/ia/mcp) — nunca por improbabilidade |
| 14 | Prompt injection | N/A | superfície inexistente neste repo (ia/mcp) — nunca por improbabilidade |
| 15 | Excessive agency/tool misuse MCP | N/A | superfície inexistente neste repo (ia/mcp) — nunca por improbabilidade |
| 16 | Tool poisoning/memória/RAG | N/A | superfície inexistente neste repo (ia/mcp) — nunca por improbabilidade |
| 17 | Vazamento prompt/PII em LLM | N/A | superfície inexistente neste repo (ia/mcp) — nunca por improbabilidade |
| 18 | Modelo ML malicioso/pickle | N/A | superfície inexistente neste repo (ia/ml) — nunca por improbabilidade |
| 19 | CI/CD poisoning/PPE | aplicável | controles da baseline + evidência em CI (ver acima) |
| 20 | Conta bot/GitHub roubada | aplicável | controles da baseline + evidência em CI (ver acima) |
| 21 | KEV sem patch | aplicável | controles da baseline + evidência em CI (ver acima) |
| 22 | Container/K8s privilegiado | N/A | superfície inexistente neste repo (docker/k8s) — nunca por improbabilidade |
| 23 | Cloud IAM/rede exposta | N/A | superfície inexistente neste repo (cloud/k8s) — nunca por improbabilidade |
| 24 | IoT credencial/OTA/debug | N/A | superfície inexistente neste repo (iot) — nunca por improbabilidade |
| 25 | Mobile storage/pinning | N/A | superfície inexistente neste repo (mobile) — nunca por improbabilidade |
| 26 | Desktop auto-update/segredo binário | N/A | superfície inexistente neste repo (desktop) — nunca por improbabilidade |
| 27 | Insider/offboarding | aplicável | controles da baseline + evidência em CI (ver acima) |
| 28 | Físico: tela/dispositivo | aplicável | controles da baseline + evidência em CI (ver acima) |
| 29 | Privacidade/LGPD/RIPD | aplicável | simulações salvas/export-import locais (`src/lib/store.js:39-79`): minimização (só final da placa salvo, `store.js:23,36`), sem envio a servidor; detecção: revisão de export; teste: `tests/store-adversarial.test.js` + fuzz `scripts/fuzz.mjs` |
| 30 | Webhook replay/pagamento | N/A | superfície inexistente neste repo (pagamento) — nunca por improbabilidade |
| 31 | Race/TOCTOU | N/A | superfície inexistente neste repo (auth/backend) — nunca por improbabilidade |
| 32 | DNS takeover/email spoof | aplicável | controles da baseline + evidência em CI (ver acima) |
| 33 | Localhost/dev server exposto | aplicável | controles da baseline + evidência em CI (ver acima) |
| 34 | Extensão editor/navegador maliciosa | aplicável | controles da baseline + evidência em CI (ver acima) |
| 35 | Malware que chama LLM/agente atacante | aplicável | controles da baseline + evidência em CI (ver acima) |
| 36 | Data poisoning/backdoor | N/A | superfície inexistente neste repo (ia/ml) — nunca por improbabilidade |
| 37 | Roubo de modelo/inferência | N/A | superfície inexistente neste repo (ia) — nunca por improbabilidade |
| 38 | Backup/ransomware/restore | aplicável | backup/restore = export/import local validado campo a campo (`src/lib/store.js:19-79`, teto 200k/50 itens); sem servidor; teste: `tests/store-adversarial.test.js` |
| 39 | Log forjado/ausente | N/A | superfície inexistente neste repo (auth/backend) — nunca por improbabilidade |
| 40 | Licença/acessibilidade/performance | aplicável | controles da baseline + evidência em CI (ver acima) |
