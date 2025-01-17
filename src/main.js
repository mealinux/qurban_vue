import { createApp } from 'vue'

import pusherService from './services/pusherService';
import { useGlobalStore } from "@/stores/globalStore";

import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'

import './assets/colors.css'

pusherService.initialize('098568305ee34cdb17bf', {
  cluster: 'eu',
});

const vuetify = createVuetify({
  components,
  directives
})

const pinia = createPinia()
const app = createApp(App);

app.use(router);
app.use(vuetify);
app.use(pinia)
app.mount('#app');

const globalStore = useGlobalStore();
globalStore.initializeApiService();