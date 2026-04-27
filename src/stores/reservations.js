import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../services/api'

export const useReservationStore = defineStore('reservations', () => {
  // Estado
  const reservations = ref([])
  const loading      = ref(false)
  const error        = ref(null)

  // Buscar todas as reservas
  async function fetchReservations() {
    loading.value = true

    try {
      const response = await api.get('/reservations')
      reservations.value = response.data
    } catch (err) {
      error.value = 'Erro ao carregar reservas.'
    } finally {
      loading.value = false
    }
  }

  // Criar nova reserva
  async function createReservation(data) {
    /**
     * data esperado:
     * {
     *   pet_name,
     *   owner_name,
     *   check_in,
     *   check_out,
     *   notes
     * }
     */
    const response = await api.post('/reservations', data)

    // adiciona no topo
    reservations.value.unshift(response.data)
  }

  // Atualizar reserva
  async function updateReservation(id, data) {
    const response = await api.patch(`/reservations/${id}`, data)

    const index = reservations.value.findIndex(r => r.id === id)
    if (index !== -1) {
      reservations.value[index] = response.data
    }
  }

  // Alterar status da reserva (ex: pending → confirmed → finished)
  async function updateStatus(id, status) {
    await updateReservation(id, { status })
  }

  // Deletar reserva
  async function deleteReservation(id) {
    await api.delete(`/reservations/${id}`)
    reservations.value = reservations.value.filter(r => r.id !== id)
  }

  return {
    reservations,
    loading,
    error,
    fetchReservations,
    createReservation,
    updateReservation,
    updateStatus,
    deleteReservation
  }
})