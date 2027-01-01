# Produto — IPVA Certo — simulador IPVA 2027 por estado e final de placa

Simulador IPVA 2027 por estado e final de placa: à vista com desconto vs parcelado, vencimentos oficiais, custo efetivo e alerta contra boleto falso — PWA offline em pt-BR, tudo local.

## Persona
Quem sente a dor que este projeto resolve, no contexto de uso real
descrito no README. Sem persona inventada além do uso documentado.

## Métrica de sucesso
A tarefa principal conclui sem erro e sem vazamento: suíte verde,
console limpo, demonstração abrindo e fluxo principal executável de
ponta a ponta por um usuário novo seguindo o "Como usar".

## Critérios de aceite
- Fluxo principal funciona como documentado, com estados de erro claros.
- Nenhum dado sai do dispositivo/serviço sem necessidade declarada
  (ver PRIVACY.md quando aplicável).
- Acessível por teclado, com foco visível e movimento reduzido.
- Regressão coberta por teste automatizado no CI.

## ESP-01 Produto: feature toggles com ciclo de vida (2026-12-25)

Nenhum toggle de experimento ativo hoje, sem hipótese de experimento ligada e sem métrica de guarda coletada. Todo toggle novo nasce registrado com tipo (release, experimento, operação com kill switch ou permissão), dono, prazo de remoção e teste nos dois estados antes de ligar. Experimento só liga com hipótese e métrica de guarda escritas antes. Fonte: Hodgson e Fowler, Feature Toggles, martinfowler.com.

Toggle candidato nomeado: estado recém confirmado na base, tipo release, dono mantenedor, remoção após entrar como confirmado com ato citado, teste nos dois estados (exemplo a verificar e confirmado). Kill switch de operação: voltar o estado para exemplo na mesma passada se o ato for retificado.

## ESP-01 Produto: árvore de oportunidade e solução (OST)

North Star (definição registrada, sem telemetria afirmada): simulações à vista contra parcelado por estado e final de placa concluídas com vencimento oficial e custo efetivo entendidos, definição registrada sem telemetria coletada hoje e medição apenas local quando houver.

Oportunidades a partir da dor real:
- janeiro concentra IPVA, IPTU e fatura das festas e a decisão à vista ou parcelado é feita no susto
- golpe do boleto falso chega por SMS e WhatsApp com link para pagar com desconto
- vencimento muda por estado e por final de placa e o prazo do desconto passa
- placa e valor do veículo são dados que o motorista não quer entregar para simular

Soluções comparadas:

| Solução | Decisão | Motivo |
|---|---|---|
| PWA offline por estado e final de placa com custo efetivo e analisador de mensagem suspeita | adotada | ataca decisão e golpe no mesmo momento de janeiro |
| calculadora genérica de desconto percentual único | descartada | ignora vencimento por placa e custo de parcelar |
| consulta automática ao site de cada secretaria | descartada por enquanto | sem fonte estável por estado, prometeria dado que não confirma |
| cadastro com placa e e-mail para lembrete | descartada | exigiria dado pessoal para função que o aparelho resolve offline |

Hipótese: separar vencimento por final de placa e custo efetivo faz o motorista decidir sem abrir o site da secretaria. Teste de suposição: pessoa simula o próprio estado e diz a data do desconto e o custo de parcelar; limiar hipotético de acertar os dois sem ajuda. Sem amostra coletada.

## ESP-01 Produto: Kano (hipótese, sem amostra)

Classificação hipotética de produto, sem questionário aplicado, sem par funcional e disfuncional coletado e sem coeficiente inventado. Regra de decisão: funcionalidade da classe obrigatória incompleta reprova o lançamento; item das classes indiferente e reversa só permanece ou é recusado com a justificativa registrada na tabela. Fonte: Kano, Seraku, Takahashi e Tsuji, Attractive Quality and Must-Be Quality, 1984.

| Funcionalidade | Classe Kano | Justificativa |
|---|---|---|
| estado sem ato oficial aparece como exemplo a verificar, nunca como confirmado | obrigatória | projeção não pode virar regra real |
| regra de nunca pagar link de mensagem e conferir a guia oficial | obrigatória | é a defesa principal contra o golpe |
| custo efetivo de parcelar em taxa mensal equivalente | desempenho | comparação mais completa gera decisão melhor |
| base por estado com ato oficial e data de conferência | desempenho | confiança cresce com fonte e frescor visíveis |
| analisador de mensagem suspeita com sinais clássicos | atrativa | responde é golpe no momento em que a mensagem chega |
| PWA offline sem cadastro e sem rastreamento, placa só no aparelho | atrativa | funciona sem entregar dado |
| exportação da simulação em JSON e impressão | indiferente | útil para guardar, não decide uso; mantida por custo baixo |
| digitar a placa só para achar o final | indiferente | atalho de digitação; justificado porque não sai do aparelho |
| link direto para pagar dentro do app | reversa | treinaria o hábito que o golpe explora; recusado |
| promessa de desconto de estado ainda não confirmado | reversa | criaria expectativa falsa; recusada |

## ESP-01 Produto: CD3 (custo de atraso dividido pela duração)

Custo de atraso por semana em ordem de grandeza declarada como estimativa de produto (unidade relativa de 1 a 10), sem dado financeiro medido. Duração até resultado utilizável em semanas. Fila ordenada da maior para a menor razão, com recálculo quando escopo ou prazo mudar. Fonte: Donald G. Reinertsen, The Principles of Product Development Flow, 2009.

| Item candidato | Custo de atraso por semana (estimativa) | Duração até utilizável (semanas) | CD3 |
|---|---:|---:|---:|
| checklist imprimível de conferência da guia para idosos | 9 | 1 | 9,00 |
| lembrete local do vencimento do desconto sem cadastro | 8 | 1 | 8,00 |
| atualização da base a cada novo ato estadual confirmado | 10 | 2 | 5,00 |
| comparativo de custo efetivo entre estados confirmados | 6 | 2 | 3,00 |
| simulação com isenção quando a regra estadual for confirmada | 7 | 3 | 2,33 |

## ESP-01 Produto: pré-mortem

Premissa: daqui a um ano o produto fracassou de forma espetacular e pública. Causas plausíveis específicas, escritas antes da discussão, agrupadas e convertidas em mitigação, sinal de alerta precoce ou decisão registrada com dono. Fonte: Gary Klein, Performing a Project Premortem, Harvard Business Review, setembro de 2007.

- Causa: motorista paga boleto falso achando que o analisador aprovou a mensagem. Resposta: mitigação: ausência de sinal nunca prova oficialidade, texto explícito; dono: mantenedor.
- Causa: estado muda desconto ou data e a base fica velha na virada do ano. Resposta: sinal precoce: data de conferência visível por estado; decisão: revisar a base a cada dezembro; dono: mantenedor.
- Causa: vencimento por final de placa é lido como data única para todos. Resposta: mitigação: final da placa junto à data em toda tela de resultado; dono: mantenedor.
- Causa: estado exemplo é lido como confirmado em captura de tela. Resposta: mitigação: rótulo exemplo a verificar junto aos valores; dono: mantenedor.
- Causa: custo efetivo é confundido com juros do parcelamento oficial. Resposta: mitigação: explicação curta de taxa implícita ao lado do valor; dono: mantenedor.

## ESP-01 Produto: mapeamento de suposições

Cada crença classificada em desejabilidade, viabilidade ou factibilidade e posicionada por importância e por evidência observável. Opinião sem observação conta como ausência de evidência. O quadrante importante e sem evidência é testado primeiro, e a decisão de perseverar, pivotar ou encerrar fica registrada com o resultado do teste quando ele rodar. Fonte: David J. Bland e Alexander Osterwalder, Testing Business Ideas, Strategyzer.

| Suposição | Tipo | Importância | Evidência observável | Teste | Decisão registrada |
|---|---|---|---|---|---|
| motorista quer decidir à vista ou parcelado sem abrir o site da secretaria | desejabilidade | alta | sem evidência observável | teste do quadrante importante sem evidência: simular o próprio estado e dizer data e custo | perseverar se acertar sem ajuda; pivotar a ordem da tela se errar |
| atos oficiais dos demais estados serão localizáveis antes de janeiro | factibilidade | alta | parcial, estados confirmados na conferência de 13/12/2026 | revisar a base a cada ato novo | perseverar mantendo exemplo rotulado |
| PWA gratuito offline sustenta uso sem receita nem cadastro | viabilidade | média | sem evidência observável | medir esforço de atualização da base por estado | perseverar enquanto couber em uma passada |
| analisador de mensagem é usado antes do clique no link | desejabilidade | alta | sem evidência observável | teste com mensagem suspeita de exemplo | pivotar o convite se a pessoa clicar antes de colar |

## ESP-01 Produto: mapa de impacto

Objetivo mensurável: toda simulação com vencimento de ato oficial ou rótulo de exemplo, custo efetivo visível e nenhuma placa saindo do aparelho, conferido na base e no fluxo offline. Sem entrega órfã de objetivo, ator e impacto. Replanejamento registrado quando o impacto for atingido ou a entrega não mover o comportamento. Fonte: Gojko Adzic, Impact Mapping, gojko.net.

| Ator | Impacto (mudança de comportamento observável) | Entregável | Suposição testável |
|---|---|---|---|
| motorista | decide à vista ou parcelado e confere a guia oficial antes de pagar | simulador por estado e placa com analisador de mensagem | suposição testável: ele diz a data do desconto e recusa link de mensagem |
| mantenedor | atualiza a base só com ato oficial confirmado | base por estado com fonte e data | suposição testável: estado sem ato nunca aparece como confirmado |
| família do motorista idoso | confere a guia impressa sem depender do celular | checklist imprimível de conferência | suposição testável: o checklist é usado na hora de pagar |
| golpista | perde o clique porque a regra de nunca pagar link de mensagem foi aprendida | analisador com sinais clássicos | suposição testável: mensagem suspeita é colada antes de qualquer clique |

## ESP-01 Produto: teste de porta falsa e sensibilidade de preço de Van Westendorp (passada de 28/12/2026)

Registro de produto sem número inventado: hipótese aparece como hipótese, sem exposição feita, sem amostra coletada e sem demanda, clique ou preço afirmado como fato. As duas práticas desta passada completam as nove do catálogo ESP-01 neste repo.

### Teste de porta falsa

Candidata ainda sem demanda provada: lembrete do vencimento do desconto pelo final da placa, com aviso alguns dias antes da data do estado escolhido. Ponto de entrada real na tela de resultado da simulação à vista contra parcelado, logo abaixo do vencimento pelo final da placa, sugerindo disponibilidade sem cobrar por algo inexistente. Fonte: Testing Business Ideas, seção 2.5 Fake Door.

- Hipótese declarada antes da exposição: quem simula em dezembro quer ser lembrado antes de o desconto vencer, e não só descobrir a data na simulação.
- Limiar de decisão definido antes da exposição: construir só se, na janela registrada, os pedidos de aviso superarem os cliques sem pedido e nenhum pedido vier acompanhado de placa digitada para coleta; expostos, cliques e pedidos anotados antes de decidir.
- Clique leva a aviso honesto de que ainda não existe, com pedido de aviso opcional, sem cobrança e sem coleta além do pedido.
- Registro do resultado: hipótese, limiar, expostos, cliques e pedidos anotados nesta seção ao fim da janela; sem exposição feita até 28/12/2026, nenhum número é afirmado e a decisão fica pendente da janela.
- Retirada do artefato: a porta sai do ar ao fim da janela do teste, construída ou não a candidata, sem manter promessa no lugar onde a necessidade aparece.

### Sensibilidade de preço de Van Westendorp

Decisão de preço ainda sem faixa provada. Conceito precificado declarado antes da coleta: versão família do IPVA Certo, com vários veículos salvos só no aparelho, lembrete de vencimento por placa e checklist de conferência da guia oficial. Unidade de cobrança declarada: reais por ano, por família, sem cadastro e sem a placa sair do aparelho. Perfil e tamanho da amostra: motorista que cuida do IPVA de mais de um veículo da família em janeiro; amostra alvo declarada como estimativa de coleta: 40 respondentes desse perfil, sem amostra coletada até 28/12/2026. Fonte: CRAN, pacote pricesensitivitymeter, Van Westendorp Price Sensitivity Meter Analysis.

Quatro perguntas abertas, nesta ordem, sem valor sugerido na pergunta:
1. Barato demais a ponto de duvidar da qualidade: abaixo de que valor por ano você duvidaria que os vencimentos por final de placa são conferidos em ato oficial?
2. Barato: a partir de que valor por ano a versão família pareceria barata diante do desconto que um vencimento perdido apaga?
3. Caro: a partir de que valor por ano ela começaria a parecer cara para um aplicativo que hoje é gratuito e offline?
4. Caro demais para considerar: acima de que valor por ano você nem cogitaria pagar e voltaria a anotar os vencimentos no papel?

- Respostas fora da ordem crescente entre as quatro perguntas são contadas como inválidas, registradas com a contagem e excluídas das curvas por critério declarado antes da coleta, sem correção silenciosa do valor respondido.
- Leitura: curvas acumuladas das quatro respostas sobre a mesma escala de preço; faixa aceitável entre o ponto de barateza marginal e o ponto de encarecimento marginal; ponto de indiferença e ponto ótimo lidos só como referência de percepção, nunca como demanda provada.
- Decisão final cruzada com custo de manter o conceito, margem necessária e teste real de compra antes de qualquer preço virar oferta; percepção de preço sozinha não autoriza cobrar.
- Registro do resultado: conceito, unidade, perfil, tamanho da amostra, respostas inválidas, curvas, os quatro pontos e a decisão tomada anotados nesta seção quando a coleta rodar; sem coleta feita até 28/12/2026, nenhuma faixa é afirmada.

## ESP-01 Produto: análise conjunta de escolha (passada de 30/12/2026)

Decisão que a análise precisa sustentar: definir o pacote do simulador de IPVA 2027 por estado e final de placa que o motorista escolheria em janeiro, sem cair no boleto falso de SMS e WhatsApp. Registro sem número inventado: atributo e nível abaixo são do produto real já descrito neste documento, hipótese aparece como hipótese e nenhum respondente, escolha, demanda ou preço é afirmado como fato. Fonte: Stanford Graduate School of Business, Conjoint Analysis in Marketing Research: A Review of New Developments, Working Paper 1070.

Atributos poucos e independentes, com níveis realistas e concretos:
- simulação da decisão: só à vista contra parcelado; à vista contra parcelado com vencimento pelo final da placa; os dois mais conferência do canal oficial de pagamento do estado.
- lembrete: sem lembrete; lembrete alguns dias antes do vencimento do desconto; lembrete mais aviso se o calendário do estado mudar.
- alcance: um veículo; veículos da família no mesmo aparelho; frota pequena com vários finais de placa.
- preço: três níveis em reais por temporada de IPVA, fixados antes da coleta a partir da faixa de percepção quando ela existir, sem valor afirmado nesta seção.

Combinações impossíveis ou proibidas declaradas antes da coleta: perfil que prometa desconto fora do calendário oficial do estado é proibido, assim como lembrete que peça dado do veículo para servidor sem necessidade declarada. Perfil combinado fora dessas proibições é montado só com os níveis acima, sem nível novo criado na hora da tarefa.

Tarefa de escolha repetida: em cada tarefa, escolher entre três perfis completos do simulador ou nenhum deles, imaginando decidir o pagamento do próprio carro em janeiro. A opção de nenhum fica sempre visível, porque recusar todos os perfis é resposta real e não erro de coleta. A ordem dos perfis e das tarefas varia entre respondentes para a posição não virar atributo escondido.

- Hipótese declarada antes da coleta: o motorista valoriza mais a conferência do canal oficial contra o boleto falso e o lembrete pelo final da placa do que ampliar o alcance para vários veículos.
- Perfil e tamanho da amostra: motorista que paga IPVA do próprio carro e já recebeu oferta falsa de desconto por mensagem; amostra alvo declarada como estimativa de coleta: 40 respondentes desse perfil, sem coleta até 30/12/2026.
- Leitura só após a coleta: utilidades parciais estimadas por nível e importância relativa de cada atributo lida pela amplitude entre seus níveis, com a contagem de escolhas de nenhum relatada junto, sem transformar preferência declarada em demanda provada.
- Simulação de preferência só dentro dos níveis testados, nunca extrapolada para nível, preço ou combinação fora da tarefa, e nunca lida como receita ou venda provada.
- Decisão final cruzada com o custo de entregar cada nível escolhido e com teste real de compra ou uso antes de qualquer perfil virar oferta, plano ou preço público.
- Registro do resultado: NÃO executado e sem coleta até 30/12/2026. Quando rodar, atributos, níveis, proibições, tarefas, perfil, tamanho da amostra, utilidades parciais, importâncias relativas, simulações dentro dos níveis testados e decisão tomada serão anotados nesta seção; até lá nenhuma utilidade, importância ou preferência é afirmada.

## ESP-01 Produto: priorização MoSCoW por prazo fixo (passada de 31/12/2026)

Prazo que manda nesta classificação: o prazo fechado é a temporada de pagamento do IPVA 2027 que abre em janeiro, janela declarada do simulador em que o motorista decide à vista ou parcelado pelo final da placa e em que boleto falso circula por SMS e WhatsApp. A data é o marco declarado do produto, não promessa a cliente nomeado, e nenhum requisito abaixo inventa usuário, demanda, métrica ou preço. Fonte: Agile Business Consortium, What is MoSCoW Prioritization.

Must Have, só o que sem ele a entrega perde o sentido ou fica ilegal, insegura ou inviável, somando no máximo sessenta por cento do esforço da janela:
- simulação à vista contra parcelado com vencimento e desconto do calendário oficial do estado escolhido, porque sem a conta certa na data certa o simulador não serve para a decisão de janeiro.
- conferência do canal oficial de pagamento do estado antes de qualquer orientação de pagar, porque mandar pagar sem checar o canal expõe o motorista ao golpe que o produto combate.
- nenhum dado do veículo sai do aparelho para simular, porque coleta desnecessária quebraria a confiança e a promessa de privacidade da simulação.

Should Have, importante e esperado, mas a entrega ainda se sustenta sem ele se a janela apertar:
- lembrete alguns dias antes do vencimento do desconto pelo final da placa, porque evita perder o desconto por esquecimento, mas quem abre o simulador já decide.
- veículos da família guardados no mesmo aparelho, porque conveniência real para casa com dois carros, fora do núcleo da decisão.

Could Have, desejável e primeiro a sair, reservado em torno de vinte por cento do esforço como contingência da janela:
- aviso se o calendário do estado mudar depois da simulação, porque protege contra retificação rara, entra com a sobra da janela.
- resumo compartilhável da decisão para mandar a quem divide o carro, porque ajuda a conversa em família, não muda a conta.

Won't Have this time, fora desta entrega com exclusão registrada para não voltar de forma informal:
- frota pequena com vários finais de placa nesta versão: exclusão registrada: público de frota pede outro desenho e estouraria a janela de janeiro.
- pagamento dentro do próprio simulador: exclusão registrada: intermediar pagamento muda a natureza e o risco do produto.

Apertou o calendário, sai resumo compartilhável e aviso de mudança antes de qualquer corte na conferência do canal oficial: quem cede é o escopo, não a temporada. Item só muda de categoria com registro datado aqui, com o motivo escrito.

## ESP-01 Produto: pontuação RICE e OKR (passada de 01/01/2027)

Pontuação RICE das iniciativas reais deste produto, na fórmula Reach vezes Impact vezes Confidence dividido por Effort. Reach é alcance estimado por trimestre, Impact segue a escala de 0,25 a 3, Confidence é percentual de confiança na estimativa e Effort é semanas-pessoa. Todos os números são estimativa de planejamento declarada para ordenar o trabalho, nunca métrica de usuário coletada, porque nenhuma telemetria de uso existe hoje neste produto. Fonte do método: Intercom, RICE scoring model.

| Iniciativa | Reach | Impact | Confidence | Effort | RICE | Leitura |
|---|---|---|---|---|---|---|
| lembrete alguns dias antes do vencimento do desconto pelo final da placa | 1200 | 2 | 70% | 2 | 840 | o desconto perdido por esquecimento é a dor mais repetida de janeiro |
| veículos da família guardados no mesmo aparelho | 800 | 1 | 90% | 1 | 720 | casa com dois carros simula sem redigitar estado e final de placa |
| resumo compartilhável da decisão para quem divide o carro | 600 | 1 | 80% | 1 | 480 | a decisão à vista ou parcelado costuma ser dividida e hoje vai por captura de tela |
| analisador de mensagem suspeita com novos padrões de golpe | 1000 | 2 | 60% | 4 | 300 | boleto falso muda de roupa a cada temporada e exige curadoria contínua |
| aviso se o calendário do estado mudar depois da simulação | 400 | 3 | 50% | 3 | 200 | retificação depois da simulação pode custar o desconto inteiro |

Ordenação resultante: 1º lembrete alguns dias antes do vencimento do desconto pelo final da placa (840); 2º veículos da família guardados no mesmo aparelho (720); 3º resumo compartilhável da decisão para quem divide o carro (480); 4º analisador de mensagem suspeita com novos padrões de golpe (300); 5º aviso se o calendário do estado mudar depois da simulação (200). Limiar de corte deste ciclo: RICE de pelo menos 390; acima dele a iniciativa entra na fila do ciclo, abaixo espera a próxima rodada de pontuação, sem entrar por entusiasmo informal. Recalcular qualquer número pede registro nesta seção com motivo, para a ordenação não mudar em silêncio.

OKR do ciclo. Objetivo: Fazer o motorista decidir à vista ou parcelado com a conta certa e sem cair no boleto falso, na temporada em que o golpe mais circula.
Resultados-chave: (1) linha de base hoje, simulação e conferência do canal oficial entregues, sem lembrete de vencimento; meta, lembrete pelo final da placa funcionando offline no aparelho, provado por teste. (2) linha de base hoje, nenhuma medição de uso coletada; meta, zero dado de veículo saindo do aparelho em qualquer fluxo novo, conferido por teste e pela política de privacidade do repo. (3) linha de base hoje, zero iniciativas acima do corte RICE entregues; meta, as duas primeiras da ordenação no ar com CI verde antes do pico de vencimentos de janeiro.
Nenhum resultado-chave promete usuário, conversão ou economia de quem simula: sem coleta, o compromisso mensurável é entrega provada e privacidade mantida.
