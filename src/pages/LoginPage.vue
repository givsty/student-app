<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.js'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()
const username = ref('')
const password = ref('')
const error = ref('')

async function submit() {
  if (auth.pending || auth.locked) return
  error.value = ''
  try {
    if (!await auth.login(username.value.trim(), password.value)) return
    const redirect = route.query.redirect
    const target = typeof redirect === 'string' && redirect.startsWith('/') && !redirect.startsWith('//')
      ? router.resolve(redirect) : null
    await router.replace(target?.meta.requiresAuth ? target.fullPath : { name: 'home' })
  } catch (cause) {
    error.value = cause.message
  }
}
</script>

<template>
  <q-page padding class="flex flex-center">
    <q-card flat bordered style="width: 360px; max-width: 100%">
      <q-card-section>
        <h1 class="text-h5 q-mt-none">Вход в систему</h1>
        <q-form class="q-gutter-md" @submit="submit">
          <q-input v-model="username" label="Логин" autocomplete="username"
            :rules="[value => !!value.trim() || 'Введите логин']" />
          <q-input v-model="password" type="password" label="Пароль" autocomplete="current-password"
            :rules="[value => !!value || 'Введите пароль']" />
          <div v-if="auth.locked" role="alert">Три неверные попытки. Вход заблокирован на 10 секунд.</div>
          <div v-else-if="error" class="text-negative" role="alert">{{ error }}</div>
          <q-btn type="submit" color="primary" label="Войти" :loading="auth.pending" :disable="auth.locked" />
        </q-form>
      </q-card-section>
    </q-card>
  </q-page>
</template>
