import { createRouter, createWebHistory } from 'vue-router'

import PizzeView from '../views/PizzeView.vue'
import PizzaDetails from '../views/PizzaDetails.vue'
import KosaricaView from '../views/KosaricaView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'pizze',
      component: PizzeView,
    },
    {
      path: '/pizze/:naziv',
      name: 'pizza-detalji',
      component: PizzaDetails,
    },
    {
      path: '/kosarica',
      name: 'kosarica',
      component: KosaricaView,
    },
  ],
})

export default router
