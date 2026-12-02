<script setup lang="ts">
import { computed } from 'vue'
import { IonBadge } from '@ionic/vue'
import type { StatusPedido } from '@/models/Pedido'

const props = defineProps<{ status: StatusPedido }>()

const cor = computed(() => {
  switch (props.status) {
    case 'pendente':
      return 'warning'
    case 'em rota':
      return 'primary'
    case 'entregue':
      return 'success'
    default:
      return 'medium'
  }
})
</script>

<template>
  <ion-badge :color="cor">{{ status }}</ion-badge>
</template>
