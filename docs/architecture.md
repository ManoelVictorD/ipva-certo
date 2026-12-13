# Arquitetura — IPVA Certo

PWA estático, sem framework e sem dependência de runtime. Build com Vite; publicação no GitHub Pages a partir de `dist/`.

## Módulos (`src/lib/`)

| Módulo | Responsabilidade |
| --- | --- |
| `dados.js` | Base IPVA 2027 por UF: confirmado (ato oficial citado) × a verificar (sem data/desconto). Fonte única da verdade dos calendários. |
| `calculo.js` | Matemática pura em centavos: IPVA, desconto, parcelas com soma exata, taxa mensal equivalente (bisseção), datas mensais com ajuste de fim de semana. |
| `validators.js` | Entrada não confiável: final da placa (Mercosul e formato antigo), valor pt-BR, percentual. Nunca lança exceção. |
| `golpe.js` | Analisador local de mensagem suspeita (sinais ponderados) + checklist da guia oficial. |
| `store.js` | Simulações no localStorage, exportação/importação JSON com validação estrita. |

`src/main.js` monta a interface com `textContent` (dado do usuário nunca vira HTML). `public/sw.js` cacheia só o shell público e assets com hash; `public/manifest.webmanifest` torna o app instalável.

## Decisões

- **Centavos inteiros** para dinheiro: soma das parcelas é sempre exata, resto na última parcela como nas guias oficiais.
- **Taxa equivalente** resolve `à vista = Σ parcela/(1+i)^k` por bisseção — é o custo efetivo de abrir mão do desconto, comparável ao rendimento líquido do dinheiro parado.
- **Honestidade de dados como invariante de código**: UF a verificar não tem campo de data/desconto; testes e fuzzing reprovam se alguma retornar data.
- **CSP sem `frame-ancestors`** (só vale por header; em meta gera mensagem no console — A39) + frame-buster em JS.

## CI/CD

`ci.yml` (lint, testes, build, fuzz, npm audit + trava A36, Gitleaks com trava A51, Trivy, Semgrep, CodeQL, Dependency Review, SBOM, actions.lock, zizmor, Socket Firewall, console silencioso A39), `pages.yml`, `scorecard.yml`, `secret-scan.yml` (TruffleHog), `zap.yml` (DAST semanal), `uptime.yml` (horário), Dependabot semanal. Actions fixadas por SHA; permissões mínimas; timeouts.
