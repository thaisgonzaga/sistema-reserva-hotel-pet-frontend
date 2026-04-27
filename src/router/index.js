import { createRouter, createWebHistory } from 'vue-router'
import LoginPage    from '../pages/LoginPage.vue'
import RegisterPage from '../pages/RegisterPage.vue'
import DashboardPage from '../pages/DashboardPage.vue'


const routes = [
  { path: '/',         redirect: '/login' },
  { path: '/login',    component: LoginPage },
  { path: '/register', component: RegisterPage },
  {
    path: '/dashboard',
    component: DashboardPage,
    meta: { requiresAuth: true }, // rota protegida
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Guard de navegação: redireciona para login se não estiver autenticado
router.beforeEach((to) => {
  const token = localStorage.getItem('token')

  if (to.meta.requiresAuth && !token) {
    return '/login'
  }
})

export default router
