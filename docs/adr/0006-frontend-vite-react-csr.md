# 0006. Frontend com Vite + React + TypeScript + Tailwind, em CSR

- Status: aceito
- Data: 2026-12-01

## Contexto

A modernização das telas é o maior valor para o cliente (ver 0001). Tudo o que roda no servidor (sessão, tradução, chamadas ao backend) já fica no BFF (ver 0003 e 0005). A documentação oficial do React recomenda começar com um framework, como o Next.

## Opções consideradas

1. Next.js.
2. React Router v7 em modo framework.
3. Vite puro + React + TypeScript, renderizado no cliente (CSR).

## Decisão

Opção 3, com Tailwind para estilo. O build gera arquivos estáticos e as telas são montadas no navegador, com os dados vindos do BFF.

Front e BFF ficam na **mesma origem**: em desenvolvimento, o proxy do Vite encaminha `/api` para o BFF; em produção, o hosting faz o mesmo redirecionamento. Assim a sessão usa um cookie `HttpOnly`, sem CORS e sem token guardado no navegador.

## Consequências

- Bom: hospedagem simples, e a separação de responsabilidades fica clara (o front não tem servidor).
- Bom: o comportamento local é o mesmo de produção, graças ao proxy.
- Ruim: o Vite puro não traz roteamento nem busca de dados; essas bibliotecas precisam ser escolhidas à parte.
- Ruim: sem SSR, não há ganho de SEO, o que não é requisito para um sistema autenticado.
- Pendente: a hospedagem no GCP ainda não foi decidida.
