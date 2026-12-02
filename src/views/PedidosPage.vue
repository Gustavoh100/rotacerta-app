<script setup lang="ts">
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonText, onIonViewWillEnter,
} from '@ionic/vue'
import PedidoCard from '@/components/PedidoCard.vue'
import { usePedidos } from '@/composables/usePedidos'

const { pedidos, carregar } = usePedidos()

// Recarrega a lista sempre que a tela aparece (inclusive ao voltar do detalhe).
onIonViewWillEnter(() => {
  carregar()
})
</script>

<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Meus pedidos</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <ion-list v-if="pedidos.length">
        <PedidoCard v-for="pedido in pedidos" :key="pedido.id" :pedido="pedido" />
      </ion-list>
      <div v-else class="ion-padding ion-text-center">
        <ion-text color="medium">
          <p>Nenhum pedido por aqui ainda.</p>
          <p><small>A lista é ligada à API no Encontro 02.</small></p>
        </ion-text>
      </div>
    </ion-content>
  </ion-page>
</template>
