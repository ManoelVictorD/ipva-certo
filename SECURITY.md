# Política de segurança — IPVA Certo

## Escopo

O IPVA Certo é um PWA 100% local (site estático no GitHub Pages): não há servidor, banco de dados, conta de usuário nem coleta de dados. A superfície de ataque é o código entregue ao navegador, a cadeia de suprimentos (dependências e Actions) e a integridade dos dados de calendário exibidos.

## Como reportar

- **Vulnerabilidade no código:** use o *private vulnerability reporting* do GitHub (aba Security → "Report a vulnerability") ou escreva para victorduarterabelo@gmail.com.
- **Dado de calendário errado:** abra uma issue pública citando o ato oficial correto (decreto/portaria e data) — dado errado aqui induz pagamento errado, então tratamos como defeito grave.
- Não envie placa, Renavam, CPF ou comprovante de pagamento em nenhum canal: o app não precisa deles e nós também não.

## Compromissos

- Correção de vulnerabilidade confirmada entra na mesma passada em que é confirmada, com teste de regressão.
- Dependências auditadas no CI (`npm audit`, Trivy, Dependency Review, Socket Firewall) e atualizadas via Dependabot.
- Segredos: Gitleaks com trava de configuração (A51), TruffleHog, secret scanning e push protection do GitHub.
- `security.txt` publicado em `/.well-known/security.txt` no site.

## Versões suportadas

Apenas a versão publicada no GitHub Pages (branch `main`) recebe correções.
