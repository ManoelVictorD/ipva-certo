# Teste adversário — IPVA Certo

Como um atacante (ou um usuário descuidado) tentaria quebrar este app, e o que segura cada tentativa. Cobertura automatizada em `tests/store-adversarial.test.js`, `tests/validators-golpe.test.js` e `scripts/fuzz.mjs` (2000 iterações, seed fixo, no CI).

| Ataque / abuso | Defesa | Evidência |
| --- | --- | --- |
| XSS pela placa, valor ou mensagem colada | DOM só com `textContent`; CSP `script-src 'self'` | teste adversarial; console-check |
| JSON importado com campo adulterado (`uf: "<script>"`, desconto 9999%) | `normalizarSimulacao` valida esquema e clampa faixas; lixo é descartado | testes de store |
| Valor absurdo (`1e999`, R$ 999 bilhões) | teto de sanidade de R$ 100 milhões; parse pt-BR estrito | testes de validators |
| Mensagem gigante colada no analisador | corte em 5000 caracteres antes da análise | teste adversarial |
| Fazer UF "a verificar" exibir data como se fosse oficial | base sem campo de data; `dataCotaUnica` retorna `null`; fuzz reprova se retornar data | testes de dados + fuzz |
| Parcelas que não somam o total (centavo perdido) | aritmética em centavos inteiros, resto na última | testes de cálculo + fuzz |
| Enquadrar o site (clickjacking) | frame-buster em JS (Pages não permite header) | THREAT-MODEL §2.3 |
| Cache do service worker servindo dado de outro usuário | worker só cacheia shell público e assets com hash | THREAT-MODEL §2.4 |
| Dependência maliciosa no install | Socket Firewall + lockfile + trava A36 + npm audit | job `socket`/`audit` do CI |
| Segredo commitado por engano | Gitleaks (trava A51) + TruffleHog + push protection | jobs `gitleaks`/`secret-scan` |
