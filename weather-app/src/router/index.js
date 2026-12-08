import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/three-day',
      name: 'three-day',
      component: () => import(/* webpackChunkName: "Three Day" */ '../views/ThreeDayView.vue'),
    },
    {
      path: '/24hour',
      name: '24hour',
      component: () => import(/* webpackChunkName: "24 Hour" */ '../views/24HourView.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import(/* webpackChunkName: "notfound" */ '../views/NotFound.vue'),
    },
  ],
})

export default router
