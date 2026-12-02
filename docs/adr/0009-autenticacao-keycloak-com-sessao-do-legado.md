# 0009. Autenticação no Keycloak, mantendo a sessão do legado na transição

- Status: proposto
- Data: 2026-12-02

## Contexto

O login é a primeira tela depois da Home. O front novo e o BFF trabalham com sessão por cookie e tokens; o JSF trabalha com `HttpSession` (JSESSIONID) e guarda o usuário logado nela. Como as telas convivem (ver 0008), o usuário precisa estar autenticado nos dois lados. Ao fim do estrangulamento, só a identidade nova deve permanecer.

## Opções consideradas

1. Login só no legado; o BFF apenas repassa o JSESSIONID.
2. Dupla autenticação: a senha é enviada ao Keycloak e ao legado.
3. Login no Keycloak e, a partir dele, criação da sessão do legado (uma autenticação, duas sessões).

## Decisão

Opção 3. O Keycloak é a identidade definitiva. A sessão do legado existe só durante a transição.

Desenho proposto (detalhes ainda em aberto):

- **Login:** fluxo Authorization Code + PKCE no Keycloak, com o BFF como client confidencial. A tela de login seria um tema do Keycloak escrito em React (Keycloakify), para manter o visual moderno.
- **Sessão do BFF:** `quarkus-oidc` em modo `web-app`, com os tokens criptografados no cookie de sessão, para o BFF continuar sem estado em memória.
- **Sessão do legado:** o BFF chama um endpoint de "login confiável" no legado, que valida o token do Keycloak, cria a `HttpSession` com o usuário e devolve o JSESSIONID. Nenhuma senha passa pelo legado. Se a sessão do legado expirar com o token ainda válido, o BFF a recria.
- **Usuários:** User Federation do Keycloak apontando para a base de usuários do legado, para não haver duas bases de senha.
- **Logout:** encerra as duas sessões.

## Consequências

- Bom: ao estrangular o legado, basta remover o endpoint de login confiável e o repasse do JSESSIONID.
- Bom: o legado nunca recebe senha, e o BFF continua stateless.
- Ruim: mais infraestrutura na primeira fase (Keycloak).
- Ruim: a dívida da sessão dupla precisa ser removida conscientemente no fim.
- Pendente: confirmar Keycloakify × tela própria, onde guardar os tokens e o mapeamento entre o usuário do Keycloak e o `uid` do DayTrader.
