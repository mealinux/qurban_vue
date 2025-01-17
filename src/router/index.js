import { createRouter, createWebHistory } from 'vue-router';

import DonationsView from '../views/DonationsView/DonationsView.vue';
import FormView from '../views/FormView/FormView.vue';

const routes = [
  {
    path: '/',
    name: 'form',
    component: FormView,
  },
  {
    path: '/donations',
    name: 'donations',
    component: DonationsView,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
