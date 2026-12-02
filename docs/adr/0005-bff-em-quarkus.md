# 0005. BFF em Quarkus com ports and adapters

- Status: aceito
- Data: 2026-12-01

## Contexto

O BFF atende a uma única UI, faz a tradução do legado (ver 0004) e o roteamento do Strangler (ver 0003). O destino final dos serviços é o GCP (Cloud Run), onde tempo de inicialização e consumo de memória pesam.

## Opções consideradas

1. BFF dentro do frontend (route handlers do Next).
2. BFF em Spring Boot.
3. BFF em Quarkus.

## Decisão

Opção 3. O BFF é escrito em Quarkus, com uma versão própria de ports and adapters baseada em dois contratos:

- **Contrato REST (porta de entrada):** o que o front enxerga, organizado por tela.
- **Contrato de client (porta de saída):** o que o BFF espera de qualquer backend, com um adapter para o legado e outro para cada serviço novo.

## Consequências

- Bom: boa aderência ao Cloud Run (inicialização rápida, opção de build nativo).
- Bom: os dois contratos deixam explícito o que é da tela e o que é do backend.
- Cuidado: o Quarkus resolve muitos beans em tempo de build. Anotações como `@IfBuildProperty` não servem como feature toggle; a escolha entre adapters deve ser feita em tempo de execução (ver 0003).
- Cuidado: a resiliência (timeout, retry, circuit breaker do SmallRye Fault Tolerance) fica nos adapters de saída, para que cada backend tenha a sua política.
