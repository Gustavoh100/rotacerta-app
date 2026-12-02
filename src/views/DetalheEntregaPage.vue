<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons,
  IonBackButton, IonList, IonItem, IonLabel, IonButton,
} from '@ionic/vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { usePedidos } from '@/composables/usePedidos'

const route = useRoute()
const { buscarPorId } = usePedidos()
const id = route.params.id as string
const pedido = computed(() => buscarPorId(id))

// ENCONTRO 03: "Marcar como entregue" vai chamar PATCH /pedidos/:id.
// ENCONTROS 11 e 12: foto do comprovante, localização e mapa entram nesta tela.
</script>

<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start">
          <ion-back-button default-href="/pedidos" text="Voltar" />
        </ion-buttons>
        <ion-title>Pedido {{ id }}</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <ion-list v-if="pedido">
        <ion-item><ion-label><h3>Cliente</h3><p>{{ pedido.cliente }}</p></ion-label></ion-item>
        <ion-item><ion-label><h3>Endereço</h3><p>{{ pedido.endereco }} — {{ pedido.bairro }}</p></ion-label></ion-item>
        <ion-item><ion-label><h3>CEP</h3><p>{{ pedido.cep }}</p></ion-label></ion-item>
        <ion-item><ion-label><h3>Status</h3></ion-label><StatusBadge slot="end" :status="pedido.status" /></ion-item>
      </ion-list>
      <p v-else>Pedido não carregado.</p>
      <ion-button expand="block" class="ion-margin-top" disabled>Marcar como entregue</ion-button>
    </ion-content>
  </ion-page>
</template>
