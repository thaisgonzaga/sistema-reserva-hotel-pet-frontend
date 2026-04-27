<template>
  <div class="auth-container">
    <div class="auth-wrapper">

      <!-- LADO ESQUERDO (BRANDING) -->
      <div class="auth-visual">
        <div class="overlay">
          <h2>Hotel Pet Manager</h2>
          <p>
            Acesse o sistema e gerencie reservas, hospedagens e cuidados dos pets com praticidade.
          </p>
        </div>
      </div>

      <!-- LADO DIREITO (FORMULÁRIO) -->
      <div class="auth-card">
        <h1>Acesso do Administrador</h1>
        <p class="subtitle">
          Entre para gerenciar as reservas do hotel pet
        </p>

        <form @submit.prevent="handleLogin">

          <div class="form-group">
            <label for="email">E-mail</label>
            <input
              id="email"
              v-model="email"
              type="email"
              placeholder="admin@hotelpet.com"
              required
            />
          </div>

          <div class="form-group">
            <label for="password">Senha</label>
            <input
              id="password"
              v-model="password"
              type="password"
              placeholder="Sua senha"
              required
            />
          </div>

          <p v-if="error" class="error">{{ error }}</p>

          <button type="submit" :disabled="loading">
            {{ loading ? 'Entrando...' : 'Entrar no sistema' }}
          </button>

        </form>

        <p class="redirect">
          Ainda não possui acesso?
          <RouterLink to="/register">Cadastrar administrador</RouterLink>
        </p>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()

const email    = ref('')
const password = ref('')
const loading  = ref(false)
const error    = ref(null)

async function handleLogin() {
  loading.value = true
  error.value   = null

  try {
    await authStore.login(email.value, password.value)
  } catch (err) {
    error.value =
      err.response?.data?.message ||
      'E-mail ou senha inválidos.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
/* CONTAINER */
.auth-container {
  min-height: 100vh;
  display: flex;
  background: #0f172a;
}

/* WRAPPER */
.auth-wrapper {
  display: flex;
  width: 100%;
}

/* LADO VISUAL */
.auth-visual {
  flex: 1;
  background: url('https://images.unsplash.com/photo-1601758228041-f3b2795255f1') center/cover no-repeat;
  position: relative;
  display: none;
}

.auth-visual .overlay {
  position: absolute;
  inset: 0;
  background: rgba(15, 23, 42, 0.75);
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 3rem;
}

.auth-visual h2 {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.auth-visual p {
  font-size: 1rem;
  opacity: 0.85;
  line-height: 1.5;
}

/* CARD */
.auth-card {
  width: 100%;
  max-width: 420px;
  margin: auto;
  background: #ffffff;
  padding: 2.5rem;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
}

/* TITULO */
h1 {
  font-size: 1.6rem;
  margin-bottom: 0.25rem;
  color: #0f172a;
}

.subtitle {
  font-size: 0.9rem;
  color: #64748b;
  margin-bottom: 1.5rem;
}

/* INPUTS */
.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 1.1rem;
}

label {
  font-size: 0.8rem;
  font-weight: 600;
  color: #334155;
  margin-bottom: 0.3rem;
}

input {
  padding: 0.65rem 0.75rem;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  font-size: 0.9rem;
  transition: all 0.2s;
}

input:focus {
  outline: none;
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99,102,241,0.2);
}

/* BOTÃO */
button {
  width: 100%;
  padding: 0.75rem;
  border-radius: 8px;
  border: none;
  background: linear-gradient(135deg, #6366f1, #4f46e5);
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.15s, box-shadow 0.15s;
}

button:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(79,70,229,0.3);
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* ERRO */
.error {
  color: #dc2626;
  font-size: 0.8rem;
  margin-bottom: 0.5rem;
}

/* LINK */
.redirect {
  margin-top: 1.4rem;
  font-size: 0.85rem;
  text-align: center;
  color: #64748b;
}

.redirect a {
  color: #4f46e5;
  font-weight: 600;
  text-decoration: none;
}

/* RESPONSIVO */
@media (min-width: 768px) {
  .auth-visual {
    display: block;
  }

  .auth-card {
    margin: 0;
  }
}
</style>