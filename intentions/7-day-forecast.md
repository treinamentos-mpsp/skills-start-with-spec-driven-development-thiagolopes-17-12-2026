# Intenção: planejamento semanal com previsão do tempo

## Intenção

Evoluir o Weather App para ajudar uma pessoa a planejar os próximos dias
depois de escolher uma cidade, preservando a consulta de clima atual que já
existe.

## Valor esperado

Olhar só o clima de hoje não responde à pergunta de quem organiza a semana.
Sete dias é o horizonte em que a pessoa consegue decidir o que fazer nos
próximos dias sem repetir buscas ou consultar outra aplicação para conhecer a
tendência do tempo.

## Resultados desejados

- Depois de buscar e selecionar uma cidade, a pessoa usuária continua vendo
   o clima atual.
- A mesma experiência apresenta a previsão dos próximos 7 dias para a cidade
   selecionada.
- Cada dia apresenta a condição climática e as temperaturas máxima e mínima.

## Restrições

- A intenção não define componentes, tipos, endpoints ou parâmetros de API;
   essas decisões ficam para a especificação e o plano.
- O comportamento atual deve ser preservado durante a evolução.
- Previsão horária, cidades favoritas e notificações não fazem parte deste
   pedido.

## Dúvidas

- Como a seção de previsão será identificada de forma acessível?
- Como datas e unidades serão apresentadas de modo consistente com o produto
   atual?
- A previsão deve incluir hoje ou começar amanhã?
- Se a previsão falhar, o clima atual continua disponível?
- Vento e umidade também devem aparecer na previsão diária?