# src/services

Pasta da UC14. Todo código que conversa com APIs e serviços externos fica aqui.

- Encontro 02: `pedidosService.ts` — GET /pedidos com axios
- Encontro 03: POST, PATCH e DELETE; tratamento de erros
- Encontros seguintes: autenticação, nuvem, push e mapas

Regra: as telas (`views`) nunca chamam a API direto. Elas usam um composable, que usa um service.
