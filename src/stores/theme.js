import { watch } from 'vue'
import { defineStore } from 'pinia'
import { Dark } from 'quasar'
import { useLocalStorage } from '../composables/useLocalStorage.js'

export const useThemeStore = defineStore('theme', () => {
  const mode = useLocalStorage('student-app-theme', 'auto')
  watch(mode, value => {
    Dark.set(value === 'auto' ? 'auto' : value === 'dark')
  }, { immediate: true })
  return { mode }
})
