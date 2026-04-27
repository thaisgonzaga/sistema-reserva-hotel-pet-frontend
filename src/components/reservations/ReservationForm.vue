<template>
  <form class="reservation-form" @submit.prevent="handleSubmit">
    <div class="form-grid">

      <!-- Informações do Pet -->
      <div class="form-section">
        <h3 class="section-title">🐾 Informações do Pet</h3>
        <div class="form-row">
          <div class="form-group">
            <label for="petName">Nome do Pet *</label>
            <input
              id="petName"
              v-model="petName"
              type="text"
              placeholder="Digite o nome do pet"
              required
            />
          </div>
        </div>
      </div>

      <!-- Informações do Tutor -->
      <div class="form-section">
        <h3 class="section-title">👤 Informações do Tutor</h3>
        <div class="form-row">
          <div class="form-group">
            <label for="tutorName">Nome do Tutor *</label>
            <input
              id="tutorName"
              v-model="tutorName"
              type="text"
              placeholder="Digite o nome do tutor"
              required
            />
          </div>
        </div>
      </div>

      <!-- Datas da Reserva -->
      <div class="form-section">
        <h3 class="section-title">📅 Período da Hospedagem</h3>
        <div class="form-row dates-row">
          <div class="form-group">
            <label for="checkinDate">Check-in *</label>
            <input
              id="checkinDate"
              v-model="checkinDate"
              type="date"
              required
              :min="today"
            />
          </div>

          <div class="form-group">
            <label for="checkoutDate">Check-out *</label>
            <input
              id="checkoutDate"
              v-model="checkoutDate"
              type="date"
              required
              :min="checkinDate || today"
            />
          </div>

          <div class="form-group nights-display" v-if="checkinDate && checkoutDate">
            <label>Noites</label>
            <div class="nights-badge">
              {{ calculateNights() }} noite{{ calculateNights() !== 1 ? 's' : '' }}
            </div>
          </div>
        </div>
      </div>

      <!-- Ações -->
      <div class="form-actions">
        <button
          type="button"
          class="btn-secondary"
          @click="resetForm"
          v-if="!isEditing"
        >
          Limpar
        </button>
        <button
          type="submit"
          class="btn-primary"
          :disabled="loading || !isFormValid"
        >
          <span v-if="loading" class="loading-spinner"></span>
          {{ loading ? 'Salvando...' : isEditing ? 'Atualizar Reserva' : 'Criar Reserva' }}
        </button>
      </div>

      <p v-if="error" class="error-message">{{ error }}</p>
      <p v-if="successMessage" class="success-message">{{ successMessage }}</p>
    </div>
  </form>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useReservationStore } from '../../stores/reservations'

const props = defineProps({
  reservation: { type: Object, default: null }
})
const emit = defineEmits(['done'])

const reservationStore = useReservationStore()

// Campos do formulário
const petName = ref(props.reservation?.pet_name || '')
const tutorName = ref(props.reservation?.tutor_name || '')
const checkinDate = ref(props.reservation?.checkin_date || '')
const checkoutDate = ref(props.reservation?.checkout_date || '')

// Estados
const loading = ref(false)
const error = ref(null)
const successMessage = ref(null)
const isEditing = ref(!!props.reservation)

// Data mínima (hoje)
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

const today = computed(() => {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
})

// Validação do formulário
const isFormValid = computed(() => {
  const checkin = parseLocalDate(checkinDate.value)
  const checkout = parseLocalDate(checkoutDate.value)

  return petName.value.trim() &&
         tutorName.value.trim() &&
         checkinDate.value &&
         checkoutDate.value &&
         checkin &&
         checkout &&
         checkin < checkout
})

// Calcular noites
function calculateNights() {
  if (!checkinDate.value || !checkoutDate.value) return 0
  const checkin = parseLocalDate(checkinDate.value)
  const checkout = parseLocalDate(checkoutDate.value)
  if (!checkin || !checkout) return 0

  const diffTime = checkout.getTime() - checkin.getTime()
  return Math.max(0, Math.round(diffTime / (1000 * 60 * 60 * 24)))
}

// Reset form
function resetForm() {
  petName.value = ''
  tutorName.value = ''
  checkinDate.value = ''
  checkoutDate.value = ''
  error.value = null
  successMessage.value = null
}

// Watch para modo edição
watch(() => props.reservation, (newVal) => {
  if (newVal) {
    petName.value = newVal.pet_name || ''
    tutorName.value = newVal.tutor_name || ''
    checkinDate.value = newVal.checkin_date || ''
    checkoutDate.value = newVal.checkout_date || ''
    isEditing.value = true
  } else {
    resetForm()
    isEditing.value = false
  }
})

async function handleSubmit() {
  if (!isFormValid.value) {
    error.value = 'Por favor, preencha todos os campos obrigatórios corretamente.'
    return
  }

  loading.value = true
  error.value = null
  successMessage.value = null

  const payload = {
    pet_name: petName.value.trim(),
    tutor_name: tutorName.value.trim(),
    checkin_date: checkinDate.value,
    checkout_date: checkoutDate.value
  }

  try {
    if (isEditing.value) {
      await reservationStore.updateReservation(props.reservation.id, payload)
      successMessage.value = 'Reserva atualizada com sucesso!'
    } else {
      await reservationStore.createReservation(payload)
      successMessage.value = 'Reserva criada com sucesso!'
      resetForm()
    }
    emit('done')

    // Limpar mensagem de sucesso após 3 segundos
    setTimeout(() => {
      successMessage.value = null
    }, 3000)
  } catch (err) {
    error.value = 'Erro ao salvar reserva. Tente novamente.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.reservation-form {
  padding: 2rem;
}

.form-grid {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.form-section {
  background: #f8fafc;
  border-radius: 12px;
  padding: 1.5rem;
  border: 1px solid #e2e8f0;
}

.section-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 1rem 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.dates-row {
  grid-template-columns: 1fr 1fr auto;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: 0.75rem 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 0.875rem;
  transition: all 0.2s ease;
  background: white;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-group textarea {
  resize: vertical;
  min-height: 80px;
}

.nights-display {
  display: flex;
  align-items: end;
}

.nights-badge {
  background: #dbeafe;
  color: #1e40af;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  text-align: center;
  min-width: 80px;
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  padding-top: 1rem;
  border-top: 1px solid #e5e7eb;
}

.btn-primary,
.btn-secondary {
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 140px;
  justify-content: center;
}

.btn-primary {
  background: #3b82f6;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: #2563eb;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.btn-primary:disabled {
  background: #9ca3af;
  cursor: not-allowed;
  transform: none;
}

.btn-secondary {
  background: white;
  color: #6b7280;
  border: 2px solid #d1d5db;
}

.btn-secondary:hover {
  background: #f9fafb;
  border-color: #9ca3af;
}

.loading-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.error-message {
  color: #dc2626;
  font-size: 0.875rem;
  background: #fef2f2;
  padding: 0.75rem 1rem;
  border-radius: 6px;
  border: 1px solid #fecaca;
  margin-top: 1rem;
}

.success-message {
  color: #059669;
  font-size: 0.875rem;
  background: #ecfdf5;
  padding: 0.75rem 1rem;
  border-radius: 6px;
  border: 1px solid #a7f3d0;
  margin-top: 1rem;
}

/* Responsividade */
@media (max-width: 768px) {
  .reservation-form {
    padding: 1rem;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .dates-row {
    grid-template-columns: 1fr;
  }

  .form-actions {
    flex-direction: column;
  }

  .btn-primary,
  .btn-secondary {
    width: 100%;
  }
}
</style>