<template>
  <div class="dashboard">

    <!-- SIDEBAR -->
    <aside class="sidebar">
      <div class="logo">
        <h2>🐾 Pet Hotel</h2>
      </div>

      <nav class="menu">
        <a 
          class="menu-item" 
          :class="{ active: activeView === 'dashboard' }"
          @click="activeView = 'dashboard'"
        >
          Dashboard
        </a>
        <a 
          class="menu-item" 
          :class="{ active: activeView === 'reservations' }"
          @click="activeView = 'reservations'"
        >
          Reservas
        </a>
      </nav>

      <button class="logout" @click="authStore.logout()">Sair</button>
    </aside>

    <!-- CONTEÚDO -->
    <div class="content">

      <!-- HEADER -->
      <header class="header">
        <div>
          <h1 v-if="activeView === 'dashboard'">Painel de Reservas</h1>
          <h1 v-else>Reservas</h1>
          <p class="subtitle">Gerencie hospedagens e tarefas do hotel pet</p>
        </div>

        <div class="user">
          <span>Olá, {{ authStore.user?.name }}</span>
        </div>
      </header>

      <!-- CARDS DE MÉTRICAS - Apenas no Dashboard -->
      <section v-if="activeView === 'dashboard'" class="stats-cards">
        <div class="stat-card">
          <h3>Pendentes</h3>
          <p>{{ pendingCount }}</p>
        </div>

        <div class="stat-card">
          <h3>Concluídas</h3>
          <p>{{ doneCount }}</p>
        </div>

        <div class="stat-card">
          <h3>Total</h3>
          <p>{{ reservationStore.reservations.length }}</p>
        </div>
      </section>

      <!-- CONTEÚDO PRINCIPAL -->
      <main class="main">

        <!-- NOVA RESERVA - Apenas no Dashboard -->
        <section v-if="activeView === 'dashboard'" class="card reservation-form-card">
          <div class="card-header">
            <div class="card-icon">🐾</div>
            <div>
              <h2>Nova Reserva</h2>
              <p>Adicione uma nova hospedagem para seu pet</p>
            </div>
          </div>
          <ReservationForm />
        </section>

        <!-- LISTA -->
        <section class="card">
          <div class="list-header">
            <h2>Atividades</h2>

            <div class="filters">
              <button
                v-for="f in filters"
                :key="f.value"
                :class="['filter-btn', { active: activeFilter === f.value }]"
                @click="activeFilter = f.value"
              >
                {{ f.label }}
              </button>
            </div>
          </div>

          <!-- ESTADOS -->
          <p v-if="reservationStore.loading" class="state-msg">Carregando...</p>
          <p v-else-if="reservationStore.error" class="state-msg error">
            {{ reservationStore.error }}
          </p>

          <!-- LISTA -->
          <template v-else>
            <ReservationItem
              v-for="reservation in filteredReservations"
              :key="reservation.id"
              :reservation="reservation"
            />

            <p v-if="filteredReservations.length === 0" class="state-msg">
              Nenhuma atividade encontrada.
            </p>
          </template>

        </section>

      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useReservationStore } from '../stores/reservations'
import ReservationForm from '../components/reservations/ReservationForm.vue'
import ReservationItem from '../components/reservations/ReservationItem.vue'

const authStore = useAuthStore()
const reservationStore = useReservationStore()

const activeView = ref('dashboard')
const activeFilter = ref('all')

const filters = [
  { label: 'Todas', value: 'all' },
  { label: 'Pendentes', value: 'pending' },
  { label: 'Concluídas', value: 'done' },
]

const filteredReservations = computed(() => {
  if (activeFilter.value === 'pending') return reservationStore.reservations.filter(r => !r.done)
  if (activeFilter.value === 'done') return reservationStore.reservations.filter(r => r.done)
  return reservationStore.reservations
})

const pendingCount = computed(() =>
  reservationStore.reservations.filter(r => !r.done).length
)

const doneCount = computed(() =>
  reservationStore.reservations.filter(r => r.done).length
)

onMounted(() => reservationStore.fetchReservations())
</script>

<style scoped>
.dashboard {
  display: flex;
  min-height: 100vh;
  background: #f8fafc;
}

/* SIDEBAR */
.sidebar {
  width: 240px;
  background: #ffffff;
  color: #374151;
  display: flex;
  flex-direction: column;
  padding: 2rem 1.5rem;
  border-right: 1px solid #e5e7eb;
  box-shadow: 2px 0 8px rgba(0,0,0,0.04);
}

.logo {
  margin-bottom: 2.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #f3f4f6;
}

.logo h2 {
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0;
  color: #1f2937;
  letter-spacing: -0.025em;
}

.menu {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  margin-bottom: 2rem;
}

.menu-item {
  padding: 0.75rem 1rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  color: #6b7280;
  transition: all 0.2s ease;
  border: none;
  background: transparent;
  text-align: left;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.menu-item:hover {
  background: #f8fafc;
  color: #374151;
  transform: translateX(2px);
}

.menu-item.active {
  background: #3b82f6;
  color: white;
  box-shadow: 0 2px 4px rgba(59, 130, 246, 0.2);
}

.menu-item.active:hover {
  background: #2563eb;
  transform: translateX(2px);
}

/* Ícones simples para os itens do menu */
.menu-item:nth-child(1)::before {
  content: "📊";
  font-size: 1rem;
}

.menu-item:nth-child(2)::before {
  content: "📅";
  font-size: 1rem;
}

.logout::before {
  content: "";
  margin-right: 0;
}

.logout {
  margin-top: auto;
  background: #ef4444;
  border: none;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  color: white;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.2s ease;
  box-shadow: 0 1px 3px rgba(239, 68, 68, 0.2);
}

.logout:hover {
  background: #dc2626;
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(239, 68, 68, 0.3);
}

/* CONTENT */
.content {
  flex: 1;
  background: #f8fafc;
}

/* HEADER */
.header {
  padding: 1.5rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header h1 {
  margin: 0;
  font-size: 1.5rem;
  color: #0f172a;
}

.subtitle {
  font-size: 0.85rem;
  color: #64748b;
}

/* STATS */
.stats-cards {
  display: flex;
  gap: 1rem;
  padding: 0 2rem;
}

.stat-card {
  flex: 1;
  background: white;
  padding: 1rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
}

.stat-card h3 {
  font-size: 0.85rem;
  color: #64748b;
}

.stat-card p {
  font-size: 1.4rem;
  font-weight: bold;
  color: #0f172a;
}

/* MAIN */
.main {
  padding: 2rem;
}

/* CARD */
.card {
  background: white;
  border-radius: 10px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
}

.reservation-form-card {
  padding: 0;
}

.reservation-form-card .card-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.card-header .card-icon {
  font-size: 2rem;
  opacity: 0.9;
}

.card-header h2 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
}

.card-header p {
  margin: 0.25rem 0 0 0;
  font-size: 0.875rem;
  opacity: 0.9;
}

/* LIST HEADER */
.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* FILTERS */
.filters {
  display: flex;
  gap: 0.5rem;
}

.filter-btn {
  padding: 0.35rem 0.85rem;
  border-radius: 20px;
  border: 1px solid #e2e8f0;
  background: white;
  cursor: pointer;
  font-size: 0.75rem;
}

.filter-btn.active {
  background: #6366f1;
  color: white;
}

/* STATE */
.state-msg {
  text-align: center;
  color: #64748b;
  padding: 1.5rem 0;
}

.state-msg.error {
  color: #dc2626;
}
</style>