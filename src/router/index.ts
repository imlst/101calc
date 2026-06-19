import { createRouter, createWebHistory } from 'vue-router';

import Home from '@/pages/Home.vue';
import Start from '@/pages/Start.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: Home,
    },
    {
      path: '/start',
      name: 'Start',
      component: Start,
    },
  ],
});

export default router;
