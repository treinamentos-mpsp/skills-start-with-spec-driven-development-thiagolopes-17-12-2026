# Plano de implementação: T9 - previsão diária de 7 dias

T9 será implementada com uma única solução técnica, já definida pelo delta F5:

- Estender `WeatherData` em `src/types/weather.ts` com `daily`, usando arrays paralelos: `time`, `temperature_2m_max`, `temperature_2m_min` e `weather_code`.
- O índice é compartilhado entre os arrays: `daily.time[i]`, `daily.temperature_2m_max[i]`, `daily.temperature_2m_min[i]` e `daily.weather_code[i]` representam o mesmo dia.
- Em `src/services/weather.ts`, `fetchWeather` continuará preservando `location` e `current` e acrescentará os parâmetros da Open-Meteo `daily=temperature_2m_max,temperature_2m_min,weather_code`, `timezone=auto` e `forecast_days=7`.
- Em `src/services/weather.test.ts`, cobrir CA5.1-CA5.3 por meio de um fixture diário e testes focados dos parâmetros e da resposta.
- T9 não modifica componentes ou a jornada E2E; esses comportamentos ficam restritos a T10 e T11.

Não haverá alternativa paralela de normalizar os arrays em objetos individuais dentro de T9. Essa normalização não é necessária no contrato externo e seria uma segunda solução técnica desnecessária.

## Feedback da primeira validação

O build de T9 ficou vermelho porque o novo campo `daily` obrigatório ainda não existia nos fixtures de `WeatherCard` e `useWeather`, e `fetchWeather` ainda não o retornava. Esses são os únicos impactos locais do contrato confirmado.

## Próximo incremento de T9

- Completar `fetchWeather` com os parâmetros `daily` e `forecast_days=7` e retornar `daily: data.daily` junto de `location` e `current`.
- Adicionar um fixture diário completo aos dois fixtures existentes de `WeatherData`, mantendo seus cenários de F2 intactos.
- Acrescentar ao teste de serviço uma prova que verifica os parâmetros da API, os sete dias e a preservação do `current`.
- Reexecutar o build e o teste focado de `src/services/weather.test.ts` antes de avançar para T10 ou T11.

## Feedback do planejamento completo

A suíte unitária passou com 23 testes e o build passou. O validador global `pnpm validate:sdd` ficou vermelho porque ainda exige as evidências de componente (CA5.1-CA5.3 em `WeatherCard.test.tsx`) e a cadeia completa do incremento. Essas evidências são entregas de T10 e T11, não partes de T9.

Consequentemente, T9 está tecnicamente concluída, mas o incremento F5 completo continua pendente até T10 e T11 serem implementadas e validadas.
