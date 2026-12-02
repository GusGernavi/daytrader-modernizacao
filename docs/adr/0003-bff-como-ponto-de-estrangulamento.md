# 0003. BFF como ponto de estrangulamento, sem gateway

- Status: aceito
- Data: 2026-12-01

## Contexto

O front novo precisa consumir o legado, e as funcionalidades vão migrar aos poucos para serviços novos. Alguém precisa decidir, a cada chamada, se ela vai para o legado ou para o serviço novo, e isso precisa ser invisível para o front.

## Opções consideradas

1. O front chama o legado direto.
2. Front → BFF → Gateway (Spring Cloud Gateway) → legado ou serviço novo; o gateway faz o roteamento do Strangler.
3. Front → BFF → legado ou serviço novo; o próprio BFF faz o roteamento.

## Decisão

Opção 3. O BFF é o ponto de estrangulamento. Cada funcionalidade tem uma porta de client com um adapter para o legado e, quando existir, outro para o serviço novo. A escolha entre eles é feita por toggle e, no canary, por percentual de usuários (por exemplo, `hash(usuário) % 100 < N`).

Os toggles ficam em configuração externa e são lidos em tempo de execução, para que um rollback não dependa de novo deploy.

## Consequências

- Bom: um componente e um salto de rede a menos; o front nunca muda quando o backend migra.
- Bom: canary e redirecionamento ficam num lugar só.
- Ruim: cada nova migração exige mudar e publicar o BFF.
- Ruim: com mais de uma instância do BFF, os toggles precisam de uma fonte compartilhada.
- A revisar: introduzir um gateway se surgir um segundo consumidor (um app mobile, outro sistema).
