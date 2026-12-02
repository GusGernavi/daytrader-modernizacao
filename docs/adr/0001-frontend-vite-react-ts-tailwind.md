# 0001. Modernizar as telas com Vite + React + TypeScript + Tailwind

- Status: aceito
- Data: 2026-12-02

## Contexto

A modernização do DayTrader segue a ordem de maior valor de negócio. A definição é que a modernização das telas é o que entrega mais valor ao cliente agora: é a parte que o usuário vê e usa, enquanto o backend legado pode continuar atendendo por trás até ser estrangulado.

As telas atuais são JSP/JSF renderizadas no servidor, acopladas à lógica do legado. O front novo vai consumir apenas o BFF (Quarkus), que concentra toda a lógica de servidor: sessão, agregação de chamadas, tradução do modelo legado e o roteamento entre legado e serviços novos.

## Opções consideradas

1. **Next.js**, recomendado pela documentação oficial do React como framework para novos apps.
2. **React Router v7 em modo framework com SPA**, também recomendado pela documentação, rodando sobre o Vite.
3. **Vite puro + React + TypeScript + Tailwind**, como SPA com renderização no cliente (CSR).
4. **Manter as telas em JSP/JSF** e modernizar só o backend.

## Decisão

Opção 3: as telas serão reescritas como uma SPA com **Vite + React + TypeScript + Tailwind CSS**, renderizada no cliente e consumindo apenas o BFF.

## Justificativa

- O valor recai nas telas, então elas vêm primeiro e não podem esperar a migração do backend.
- O BFF já ocupa o papel de servidor. Os recursos de servidor do Next.js (route handlers, server components, server actions) criariam um segundo lugar para lógica de servidor e deixariam a fronteira confusa.
- Vite puro mantém o front simples: o build gera arquivos estáticos, fáceis de hospedar numa CDN ou hospedagem estática.
- TypeScript dá segurança no consumo dos contratos do BFF.
- Tailwind permite construir uma interface própria sem depender de uma biblioteca de componentes.

## Consequências

- **Bom:** front desacoplado do legado desde o início; não muda quando o backend for migrado, porque o BFF absorve as trocas.
- **Bom:** hospedagem barata e simples (arquivos estáticos).
- **Ruim:** roteamento, busca de dados e estados de carregamento precisam ser escolhidos e montados à mão, já que o Vite puro não os traz.
- **Ruim:** sem renderização no servidor; aceitável para uma aplicação autenticada que não depende de SEO.
- **Requisito:** front e BFF devem ficar na mesma origem (`/api` encaminhado ao BFF), via proxy do Vite localmente e regra de redirecionamento na hospedagem, para evitar CORS e permitir cookie de sessão `HttpOnly`.
- **A revisar:** se surgir necessidade de renderização no servidor em alguma rota, o React Router v7 em modo framework é o caminho de migração com menor custo.
