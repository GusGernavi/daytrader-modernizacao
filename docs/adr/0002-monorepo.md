# 0002. Monorepo com uma esteira por aplicação

- Status: aceito
- Data: 2026-12-01

## Contexto

O projeto tem o legado, o BFF, o frontend e, mais tarde, os serviços novos. Na fase atual, quase toda mudança atravessa as camadas: o endpoint no legado, o adapter no BFF e a tela no front. Futuramente haverá uma esteira de CI/CD para todas as aplicações. Não há times diferentes cuidando de cada parte.

## Opções consideradas

1. Um repositório por aplicação.
2. Trabalhar direto no fork do DayTrader.
3. Um monorepo novo, com uma pasta por aplicação.

## Decisão

Opção 3: o repositório `daytrader-modernizacao`, com `legacy/`, `bff/`, `frontend/` e `docs/`. Cada aplicação terá a sua própria esteira, disparada só quando a sua pasta mudar (filtro por `paths` no GitHub Actions ou `--included-files` no Cloud Build).

## Consequências

- Bom: uma mudança que atravessa as camadas vira um único commit ou PR.
- Bom: o repositório conta a história inteira, do legado ao novo, e funciona como portfólio.
- Ruim: as esteiras precisam de filtros por pasta para não rodar tudo a cada mudança.
- Ruim: o histórico original do DayTrader não fica no repositório (o código foi copiado para `legacy/`).
- A revisar: separar repositórios se surgirem times diferentes por aplicação.
