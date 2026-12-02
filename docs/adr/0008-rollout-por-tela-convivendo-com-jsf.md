# 0008. Rollout por tela, convivendo com o JSF

- Status: aceito
- Data: 2026-12-02

## Contexto

As telas serão reimplementadas aos poucos (ver 0001). Algumas telas pouco usadas não justificam a migração agora. O usuário precisa navegar entre telas novas (React) e antigas (JSF) sem perceber que são duas aplicações.

## Opções consideradas

1. Só liberar o front novo quando todas as telas estiverem migradas.
2. Embutir as telas JSF dentro do React por iframe.
3. Liberar tela por tela: as modernas no React, as menos usadas no JSF, com navegação cruzada pelo menu.

## Decisão

Opção 3. O menu das telas novas leva a telas específicas do legado, e o menu do legado leva às rotas do React.

Para isso:

- Front, BFF e legado ficam sob o **mesmo domínio**, com roteamento por path num proxy, para que os cookies sejam compartilhados.
- As telas JSF que forem destino do menu precisam ser acessíveis por GET (URL própria, parâmetros com `f:viewParam`). Telas que só existem depois de um postback, ou que dependem de estado deixado na sessão pela tela anterior, precisam ser ajustadas.
- A sessão é compartilhada entre os dois lados conforme a 0009.

## Consequências

- Bom: valor entregue desde a primeira tela, sem esperar a migração completa.
- Bom: passar uma tela de um lado para o outro é uma mudança de rota.
- Ruim: o visual muda quando o usuário passa de uma aplicação para a outra; pode ser amenizado com um CSS mínimo no legado.
- Ruim: o logout e a expiração de sessão precisam ser tratados nos dois lados.
