import { ref } from 'vue'
import type { Pedido } from '@/models/Pedido'

// Estado compartilhado entre as telas (mesmo padrão de composable da UC13).
const pedidos = ref<Pedido[]>([])
const carregando = ref(false)
const erro = ref<string | null>(null)

export function usePedidos() {
  /**
   * Busca os pedidos na API.
   * ENCONTRO 02: substituir o corpo desta função pela chamada ao service
   * criado em src/services/pedidosService.ts (axios + GET /pedidos).
   */
  async function carregar(): Promise<void> {
    pedidos.value = []
  }

  function buscarPorId(id: string): Pedido | undefined {
    return pedidos.value.find((p) => p.id === id)
  }

  return { pedidos, carregando, erro, carregar, buscarPorId }
}
