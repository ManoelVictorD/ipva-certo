# SLO e recuperação — IPVA Certo — simulador IPVA 2027 por estado e final de placa

- **Objetivo:** demonstração/serviço disponível e íntegro; orçamento
  de erro mensal de 1% das verificações de uptime (quando há uptime).
- **Detecção:** workflow de uptime/console do CI; falha abre alerta e
  só fecha com recuperação verificada, nunca por silêncio.
- **Recuperação:** rollback pela release anterior (docs/ROLLBACK.md);
  dado local do usuário não é tocado pela recuperação.
- **Revisão:** SLO e orçamento revistos a cada rotação de especialistas.

## Encerramento gracioso (ESP-10, A187 em 28/12/2026)

Decisão fundamentada de ausência: este repo é aplicação estática local, sem API própria nem processo residente. Números
próprios conferidos nesta passada: 0 processos servidor de longa duração,
0 conexões aceitas para drenar, 7 arquivos em src/ e
11 workflows. Sem processo residente não há SIGTERM para
tratar nem conexão em andamento para concluir, por isso handler seria
código morto. Gatilho de revisão: ao nascer servidor, daemon, worker ou
transporte residente, o encerramento gracioso com parada de aceite,
drenagem e prazo declarado entra no mesmo commit que cria o processo,
com teste executável do sinal.

## Quando chamar uma pessoa (ESP-20, 2026-12-29)

O chamado exige urgência, ação possível e impacto visível ao mesmo
tempo. Neste simulador, o trio aparece se o veredito de golpe aprovar
uma guia falsa como oficial, porque o dinheiro do motorista vai para
o fraudador; se desconto ou parcelamento for afirmado para um estado
cujo calendário de 2027 ainda não foi publicado, inventando regra que
não existe; ou se o final de placa apontar vencimento errado e a
pessoa perder o prazo confiando na tela. Captura visual oscilando,
fila de CI e aviso de dependência sem exploração conhecida ficam em
registro para a revisão seguinte, sem acordar ninguém: alarme sem
decisão possível desgasta a atenção que o caso grave vai precisar.
