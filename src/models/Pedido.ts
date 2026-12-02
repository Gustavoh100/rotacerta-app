/** Situações possíveis de um pedido, exatamente como vêm da API. */
export type StatusPedido = 'pendente' | 'em rota' | 'entregue'

/** Formato de um pedido devolvido pela API do RotaCerta (GET /pedidos). */
export interface Pedido {
  id: string
  cliente: string
  endereco: string
  bairro: string
  cep: string
  status: StatusPedido
}
