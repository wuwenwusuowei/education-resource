import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('@/views/Home/Index.vue')
    },
    {
      path: '/results',
      name: 'Results',
      component: () => import('@/views/Results/Index.vue')
    },
    {
      path: '/about',
      name: 'About',
      component: () => import('@/views/About/Index.vue')
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ]
})

export default router