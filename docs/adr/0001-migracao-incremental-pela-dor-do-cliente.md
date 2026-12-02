# 0001. Migração incremental guiada pela maior dor do cliente

- Status: aceito
- Data: 2026-12-01

## Contexto

O DayTrader (Java EE 7, telas em JSF) será modernizado até uma arquitetura moderna no GCP. Num legado real, as dores podem estar na interface, na performance, na manutenibilidade, no acoplamento, no custo de infraestrutura, na falta de documentação ou na dificuldade de contratar gente para tecnologias antigas.

Para este projeto, assume-se que a maior dor do cliente é a **interface**: a tela é pequena, fica encostada à esquerda, usa componentes antigos e não foi pensada para mobile.

## Opções consideradas

1. Reescrita completa (big bang) e troca única do sistema.
2. Migração incremental começando pelo backend (serviços e dados).
3. Migração incremental começando pelo que mais dói para o cliente (a UI), com Strangler Fig.

## Decisão

Opção 3. A migração é feita parte por parte, priorizando o que gera o maior e mais rápido impacto para o usuário final. Primeiro as telas são reimplementadas, ainda chamando o legado. Depois, as funcionalidades do backend são estranguladas uma a uma.

Escopo da primeira fase: Home (estática), login, portfolio e quotes/trade. O canary release fica para um segundo momento.

## Consequências

- Bom: o usuário percebe valor desde as primeiras entregas, e o risco de cada passo é pequeno.
- Bom: o legado continua operando durante toda a migração.
- Ruim: durante a transição convivem duas aplicações (React e JSF), com custo de integração (ver 0008 e 0009).
- Ruim: o legado precisa ganhar uma API antes de qualquer tela nova funcionar (ver 0004).
