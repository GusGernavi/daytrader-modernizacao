# 0007. Contratos documentados pelo OpenAPI gerado no código

- Status: aceito
- Data: 2026-12-01

## Contexto

O projeto tem contratos entre o front e o BFF, entre o BFF e a fachada do legado e, mais tarde, entre o BFF e os serviços novos. Esses contratos precisam estar documentados.

## Opções consideradas

1. Pasta `contracts/` com arquivos OpenAPI escritos antes do código (design-first), validados nos dois lados.
2. OpenAPI gerado a partir do código pelo Quarkus (code-first).

## Decisão

Opção 2. Os contratos são documentados pelo OpenAPI que o Quarkus gera a partir dos resources (SmallRye OpenAPI). Uma pasta de contratos separada foi considerada over engineering para o tamanho deste projeto.

## Consequências

- Bom: a documentação nunca fica desatualizada em relação ao código.
- Bom: menos arquivos e menos processo para manter.
- Ruim: o contrato só existe depois que o código existe; não dá para o front e o BFF trabalharem em paralelo a partir de um contrato acordado antes.
- Pendente: como documentar a fachada do legado, que roda no Liberty e não no Quarkus.
- A revisar: migrar para design-first se mais de um time ou consumidor passar a depender dos contratos.
