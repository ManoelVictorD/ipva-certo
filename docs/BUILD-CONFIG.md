# Configuração aprovada de construção: ipva-certo

Registro de 28/12/2026 da prática ESP-12 da A187, NIST SSDF PW.6, para o
simulador local de IPVA 2027 por estado e final de placa. Este documento amarra a construção aprovada às ferramentas
reais deste repositório; mudança de ferramenta sem atualizar este registro
é achado de revisão, não detalhe livre.

## Construção aprovada

- Base: Vite com npm ci sem scripts de instalação; trava de versões em package-lock.json.
- Workflows vigentes (11): canary-trava.yml, ci.yml, links-integros.yml, mutacao.yml, pages.yml, pre-commit.yml, release.yml, scorecard.yml, secret-scan.yml, uptime.yml, zap.yml.
- Ferramentas de verificação presentes nos workflows: CodeQL, Gitleaks, OWASP ZAP, OpenSSF Scorecard, SBOM Anchore, Socket, TruffleHog, atestado de proveniência, pre-commit, revisão de dependências.
- Ações de terceiros fixadas por SHA nos workflows, conferidas na leitura
  desta passada; referência móvel nova exige justificativa registrada.
- Segredo nenhum entra na construção: credencial de publicação, quando
  existe, vive no cofre do provedor e nunca no código nem no artefato.

## Achados triados nesta passada

- Superfície de construção lida arquivo a arquivo: 7 arquivos
  em src/ e 11 workflows. Nenhum script de construção novo foi
  introduzido pela A187 neste repo.
- Achado aberto de construção: nenhum. Ferramenta ausente da lista acima
  não foi declarada como se existisse.
- Revisão obrigatória quando entrar compilador, empacotador, imagem de
  contêiner ou ação de terceiros nova, antes do primeiro uso em release.
