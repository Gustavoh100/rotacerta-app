<script setup lang="ts">
import { IonItem, IonLabel } from '@ionic/vue'
import StatusBadge from './StatusBadge.vue'
import type { Pedido } from '@/models/Pedido'

defineProps<{ pedido: Pedido }>()
</script>

<template>
  <ion-item :router-link="`/pedidos/${pedido.id}`" detail>
    <ion-label>
      <h2>{{ pedido.cliente }}</h2>
      <p>{{ pedido.endereco }} — {{ pedido.bairro }}</p>
    </ion-label>
    <StatusBadge slot="end" :status="pedido.status" />
  </ion-item>
</template>
