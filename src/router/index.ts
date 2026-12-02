import { createRouter, createWebHistory } from '@ionic/vue-router'
import type { RouteRecordRaw } from 'vue-router'
import LoginPage from '@/views/LoginPage.vue'
import PedidosPage from '@/views/PedidosPage.vue'

const routes: Array<RouteRecordRaw> = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: LoginPage },
  { path: '/pedidos', component: PedidosPage },
  { path: '/pedidos/:id', component: () => import('@/views/DetalheEntregaPage.vue') },
]

// ENCONTRO 06: a guarda de rota (router.beforeEach) que exige login entra aqui.
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
