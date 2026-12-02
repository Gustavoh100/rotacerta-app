# RotaCerta — app do entregador

Projeto base da **UC14 — Codificar acesso a web services e recursos de sistemas móveis**
Técnico em Informática para Internet · Senac Hub de Tecnologia — Joinville/SC

O RotaCerta é uma transportadora fictícia de Joinville. Hoje os pedidos chegam pelo WhatsApp e o comprovante de entrega se perde no grupo. Sua equipe vai construir o app do entregador ao longo dos 15 encontros da UC.

As telas já estão prontas. **Na UC14 você escreve a parte que conecta o app à internet:** APIs, nuvem, login, notificações e serviços de mapa.

## Stack

A mesma da UC13, nas mesmas versões: Ionic 9 + Vue 3.5 + vue-router 5 + Capacitor 8 em TypeScript, com Vite e Vitest. Node.js 22 ou mais novo.
A UC14 acrescenta json-server (API simulada) e, nos próximos encontros, axios, Firebase e outros serviços.

## Como rodar

Pré-requisito: o ambiente que você montou na UC13 (Node.js, Ionic CLI, VS Code, Android Studio).

```bash
# 1. Instale as dependências (só na primeira vez)
npm install

# 2. Terminal 1: suba a API simulada em http://localhost:3000
npm run api

# 3. Terminal 2: rode o app no navegador
ionic serve        # ou: npm run dev
```

Testes:

```bash
npm run test:unit
```

No emulador Android (como na UC13):

```bash
npm run build
npx cap add android   # só na primeira vez
npx cap sync android
npx cap run android
```

> No emulador, a API do seu computador fica em `http://10.0.2.2:3000`, não em `localhost`. Veja o arquivo `.env.example`.

## Estrutura

```
rotacerta-app/
├── api/db.json            ← dados da API simulada (json-server)
├── docs/endpoints.md      ← mapa de endpoints da equipe (Encontro 01)
├── src/
│   ├── views/             ← telas prontas: Login, Pedidos, Detalhe da entrega
│   ├── components/        ← PedidoCard e StatusBadge
│   ├── models/Pedido.ts   ← formato do pedido que vem da API
│   ├── composables/       ← usePedidos(): estado compartilhado entre as telas
│   ├── services/          ← VAZIA: a UC14 começa aqui
│   ├── router/index.ts    ← rotas
│   └── main.ts
├── tests/unit/            ← testes com Vitest
└── capacitor.config.ts
```

## API simulada

Com `npm run api` rodando, teste no Postman ou no navegador:

| Método | URL | O que faz |
| --- | --- | --- |
| GET | `http://localhost:3000/pedidos` | Lista todos os pedidos |
| GET | `http://localhost:3000/pedidos/2` | Busca o pedido 2 |
| GET | `http://localhost:3000/pedidos?status=pendente` | Filtra os pendentes |
| PATCH | `http://localhost:3000/pedidos/2` | Altera campos do pedido 2 (body JSON) |
| POST | `http://localhost:3000/pedidos` | Cria um pedido (body JSON) |
| DELETE | `http://localhost:3000/pedidos/2` | Apaga o pedido 2 |

O json-server grava as alterações no `api/db.json`. Para voltar ao original: `git checkout api/db.json`.

## O que entra em cada encontro

| Encontro | O que o app ganha |
| --- | --- |
| 01 | API simulada, mapa de endpoints, projeto rodando |
| 02 | Lista de pedidos vinda da API (service com axios) |
| 03 | Atualizar status, criar e apagar pedidos; tratamento de erros |
| 04 | Consulta a um serviço SOAP |
| 05–06 | Segurança e login (inclusive com Google/GitHub) |
| 07–09 | Dados e comprovantes salvos na nuvem |
| 10 | Notificação de "novo pedido" vinda do servidor |
| 11–12 | Foto e localização enviadas à nuvem; mapa da rota |
| 13–14 | Testes de integração, pull request e CI |
| 15 | Entrega final |

## Segurança (vale para a UC inteira)

- Nunca coloque senhas, tokens ou chaves no código. Use o arquivo `.env`, que não vai para o GitHub.
- Nunca faça commit de `node_modules`, `android/`, `.env` ou `google-services.json`: o `.gitignore` já cuida disso.
- Os dados do `db.json` são fictícios. Em um projeto real, nome e endereço de cliente são dados pessoais.
