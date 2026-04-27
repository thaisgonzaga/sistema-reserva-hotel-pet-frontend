import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../services/api'
import router from '../router'

export const useAuthStore = defineStore('auth', () => {
  // Estado
  const user  = ref(null)
  const token = ref(localStorage.getItem('token') || null)

  // Computed: retorna true se o usuário está autenticado
  const isAuthenticated = computed(() => !!token.value)

  // Ações
  async function register(name, email, password, passwordConfirmation) {
    const response = await api.post('/register', {
      name,
      email,
      password,
      password_confirmation: passwordConfirmation,
    })

    setAuth(response.data)
    router.push('/dashboard')
  }

  async function login(email, password) {
    const response = await api.post('/login', { email, password })

    setAuth(response.data)
    router.push('/dashboard')
  }

  async function logout() {
    await api.post('/logout')

    clearAuth()
    router.push('/login')
  }

  // Salva token e usuário
  function setAuth(data) {
    token.value = data.token
    user.value  = data.user
    localStorage.setItem('token', data.token)
  }

  // Limpa token e usuário
  function clearAuth() {
    token.value = null
    user.value  = null
    localStorage.removeItem('token')
  }

  return { user, token, isAuthenticated, register, login, logout }
})