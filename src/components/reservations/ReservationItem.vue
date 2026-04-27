<template>
  <div class="reservation-item">
    <!-- Modo visualização -->
    <template v-if="!editing">
      <div class="reservation-info">
        <div class="reservation-header">
          <span class="pet-name">🐾 {{ reservation.pet_name }}</span>
          <span class="tutor-name">👤 {{ reservation.tutor_name }}</span>
        </div>
        <div class="reservation-dates">
          <span class="date-badge checkin">
            📅 Check-in: {{ formatDate(reservation.checkin_date) }}
          </span>
          <span class="date-badge checkout">
            📅 Check-out: {{ formatDate(reservation.checkout_date) }}
          </span>
          <span class="nights-badge">
            🌙 {{ calcNights(reservation.checkin_date, reservation.checkout_date) }} noite(s)
          </span>
        </div>
      </div>
      <div class="reservation-actions">
        <button class="btn-edit" @click="editing = true">Editar</button>
        <button class="btn-delete" @click="handleDelete">Excluir</button>
      </div>
    </template>

    <!-- Modo edição inline -->
    <template v-else>
      <ReservationForm :reservation="reservation" @done="editing = false" />
      <button class="btn-cancel" @click="editing = false">Cancelar</button>
    </template>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useReservationStore } from '../../stores/reservations'
import ReservationForm from './ReservationForm.vue'

const props = defineProps({
  reservation: { type: Object, required: true }
})

const reservationStore = useReservationStore()
const editing = ref(false)

function parseLocalDate(value) {
  if (!value) return null
  if (value.includes('/')) {
    const [day, month, year] = value.split('/')
    return new Date(Number(year), Number(month) - 1, Number(day))
  }

  const datePart = value.split('T')[0]
  const [year, month, day] = datePart.split('-')
  return new Date(Number(year), Number(month) - 1, Number(day))
}

function formatDate(dateStr) {
  if (!dateStr) return '—'
  if (dateStr.includes('/')) {
    return dateStr
  }

  const date = parseLocalDate(dateStr)
  if (!date || isNaN(date)) return '—'
  return date.toLocaleDateString('pt-BR')
}

function calcNights(checkin, checkout) {
  if (!checkin || !checkout) return 0
  const checkinDate = parseLocalDate(checkin)
  const checkoutDate = parseLocalDate(checkout)
  if (!checkinDate || !checkoutDate) return 0
  const diff = checkoutDate.getTime() - checkinDate.getTime()
  return Math.max(0, Math.round(diff / (1000 * 60 * 60 * 24)))
}

async function handleDelete() {
  if (confirm(`Tem certeza que deseja excluir a reserva de "${props.reservation.pet_name}"?`)) {
    await reservationStore.deleteReservation(props.reservation.id)
  }
}
</script>

<style scoped>
.reservation-item {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 1rem;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  margin-bottom: 0.75rem;
  background: white;
  transition: box-shadow 0.2s;
}
.reservation-item:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.reservation-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.reservation-header {
  display: flex;
  gap: 1.25rem;
  flex-wrap: wrap;
  align-items: center;
}

.pet-name {
  font-weight: 700;
  font-size: 1rem;
  color: #1a1a1a;
}

.tutor-name {
  font-size: 0.9rem;
  color: #555;
}

.reservation-dates {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  align-items: center;
}

.date-badge {
  font-size: 0.8rem;
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  font-weight: 500;
}

.checkin {
  background: #d1fae5;
  color: #065f46;
}

.checkout {
  background: #fee2e2;
  color: #991b1b;
}

.nights-badge {
  font-size: 0.8rem;
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  background: #ede9fe;
  color: #5b21b6;
  font-weight: 500;
}

.reservation-actions {
  display: flex;
  gap: 0.5rem;
  flex-shrink: 0;
}

.btn-edit,
.btn-delete,
.btn-cancel {
  padding: 0.35rem 0.75rem;
  border: none;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-edit   { background: #e0e7ff; color: #4f46e5; }
.btn-delete { background: #fee2e2; color: #dc2626; }
.btn-cancel { background: #f3f4f6; color: #555; }

.btn-edit:hover   { background: #c7d2fe; }
.btn-delete:hover { background: #fecaca; }
.btn-cancel:hover { background: #e5e7eb; }
</style>