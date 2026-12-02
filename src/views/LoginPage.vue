<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonInput, IonButton, IonText,
} from '@ionic/vue'

const router = useRouter()
const email = ref('')
const senha = ref('')

// ENCONTROS 05 e 06: o login de verdade (token, Firebase Auth) entra aqui.
// Por enquanto o botão só leva à lista de pedidos.
function entrar() {
  router.push('/pedidos')
}
</script>

<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>RotaCerta</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <ion-text color="medium"><p>App do entregador</p></ion-text>
      <ion-list>
        <ion-item>
          <ion-input v-model="email" type="email" label="E-mail" label-placement="stacked" placeholder="entregador@rotacerta.com" />
        </ion-item>
        <ion-item>
          <ion-input v-model="senha" type="password" label="Senha" label-placement="stacked" />
        </ion-item>
      </ion-list>
      <ion-button expand="block" class="ion-margin-top" @click="entrar">Entrar</ion-button>
    </ion-content>
  </ion-page>
</template>
