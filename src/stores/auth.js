import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { useLocalStorage } from '../composables/useLocalStorage.js'
import { findAccount } from '../services/authApi.js'

export const useAuthStore = defineStore('auth', () => {
  const user = useLocalStorage('student-app-user', null)
  const isAuthenticated = computed(() => Boolean(user.value?.name && user.value?.username))
  const pending = ref(false)
  const locked = ref(false)
  let failures = 0

  async function login(username, password) {
    if (pending.value || locked.value) return
    pending.value = true
    try {
      const account = await findAccount(username, password)
      if (!account) {
        failures++
        if (failures === 3) {
          failures = 0
          locked.value = true
          setTimeout(() => { locked.value = false }, 10000)
        }
        throw new Error('Неверный логин или пароль.')
      }
      failures = 0
      user.value = { id: account.id, name: account.name, username: account.username }
      return true
    } finally {
      pending.value = false
    }
  }

  function logout() {
    user.value = null
  }

  return { user, isAuthenticated, pending, locked, login, logout }
})
