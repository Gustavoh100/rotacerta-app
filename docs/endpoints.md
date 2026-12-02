# Mapa de endpoints — API RotaCerta

Equipe: ____________________

Regra: a URL tem o **recurso** (substantivo no plural); a ação fica no **método HTTP**.

| O cliente quer… | Método | Endpoint | O que volta |
| --- | --- | --- | --- |
| Ver todos os pedidos do dia | GET | `/pedidos` | Lista de pedidos (200) |
| Ver os detalhes de um pedido | GET | `/pedidos/2` | Um pedido (200) ou 404 |
| Ver só os pedidos pendentes | | | |
| Marcar um pedido como entregue | | | |
| Cadastrar um pedido novo | | | |
| Cancelar (apagar) um pedido | | | |
