# 0004. Fachada de API no legado com contrato espelho; a ACL é o BFF

- Status: aceito
- Data: 2026-12-01

## Contexto

O DayTrader só tem telas JSF; não existem WebServices para o BFF chamar. Para as telas novas funcionarem, o legado precisa expor suas funcionalidades por uma API. Ao mesmo tempo, o modelo do legado não deve contaminar o modelo dos serviços novos.

## Opções consideradas

1. Criar no legado uma API com o contrato de domínio final, fazendo a tradução dentro dele.
2. Criar no legado uma fachada de API simples, com o contrato do próprio legado (espelho), e fazer a tradução no BFF.

## Decisão

Opção 2. O legado ganha uma fachada JAX-RS que expõe as funcionalidades como elas existem hoje, usando os mesmos mecanismos que as telas usam para acessar a lógica (para respeitar os modos de execução configurados no DayTrader). Essa API é **legada e temporária**: existe só para o BFF conseguir chamar o legado e será removida junto com ele no estrangulamento.

A **Anti-Corruption Layer é o BFF**: o adapter de client converte o modelo do legado para o modelo das portas. Os DTOs do legado não saem do adapter.

## Consequências

- Bom: a fachada é fiel ao legado e não exige decisões de domínio, então é rápida de criar.
- Bom: fica claro onde está a tradução (no BFF) e onde não deve haver regra de negócio (na fachada).
- Ruim: quando um serviço novo substituir uma funcionalidade, o BFF precisa de um adapter novo, porque os contratos serão diferentes.
- Cuidado: a ACL só funciona se os DTOs do legado não vazarem para o contrato REST do BFF. Um teste de arquitetura (ArchUnit) pode garantir isso.
