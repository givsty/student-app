<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          @click="toggleLeftDrawer"
        />

        <q-toolbar-title>
          Quasar App
        </q-toolbar-title>

        <template v-if="auth.isAuthenticated">
          <span>{{ auth.user.name }}</span>
          <q-btn flat label="Выйти" @click="logout" />
        </template>
        <q-btn v-else-if="$route.name !== 'login'" flat label="Войти" :to="{ name: 'login' }" />
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="leftDrawerOpen"
      show-if-above
      bordered
    >
      <q-list>
        <q-item-label header>Страницы</q-item-label>
        <q-item v-for="page in pages" :key="page.to" :to="page.to" exact>
          <q-item-section avatar>
            <q-icon :name="page.icon" />
          </q-item-section>
          <q-item-section>{{ page.label }}</q-item-section>
        </q-item>

        <q-item>
          <q-item-section>
            <q-select v-model="theme.mode" label="Тема оформления" outlined dense
              :options="themes" emit-value map-options />
          </q-item-section>
        </q-item>

        <q-item-label header>Ссылки Quasar</q-item-label>
        <EssentialLink
          v-for="link in linksList"
          :key="link.label"
          v-bind="link"
        />
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { useThemeStore } from '@/stores/theme.js'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.js'
import { watch, ref } from 'vue'
import EssentialLink from '@/components/EssentialLink.vue'
import { useStudentsStore } from '@/stores/students.js'

const theme = useThemeStore()
const themes = [
  { label: 'Как в системе', value: 'auto' },
  { label: 'Светлая', value: 'light' },
  { label: 'Тёмная', value: 'dark' },
]
const studentsStore = useStudentsStore()
const auth = useAuthStore()
const router = useRouter()
watch(() => auth.isAuthenticated, signedIn => {
  if (signedIn) studentsStore.loadStudents()
}, { immediate: true })

function logout() {
  auth.logout()
  router.replace({ name: 'login' })
}


const pages = [
  { to: '/', label: 'Главная', icon: 'home' },
  { to: '/students', label: 'Студенты', icon: 'school' },
  { to: '/books', label: 'Каталог книг', icon: 'menu_book' },
  { to: '/contacts', label: 'Контакты', icon: 'contacts' },
  { to: '/second', label: 'Вторая страница', icon: 'article' },
  { to: '/about', label: 'О курсе', icon: 'info' },
]

const linksList = [
  {
    label: 'Docs',
    caption: 'quasar.dev',
    icon: 'school',
    link: 'https://quasar.dev'
  },
  {
    label: 'GitHub',
    caption: 'github.com/quasarframework',
    icon: 'code',
    link: 'https://github.com/quasarframework'
  },
  {
    label: 'Discord Chat Channel',
    caption: 'chat.quasar.dev',
    icon: 'chat',
    link: 'https://chat.quasar.dev'
  },
  {
    label: 'Forum',
    caption: 'forum.quasar.dev',
    icon: 'record_voice_over',
    link: 'https://forum.quasar.dev'
  },
  {
    label: 'Twitter',
    caption: '@quasarframework',
    icon: 'rss_feed',
    link: 'https://twitter.quasar.dev'
  },
  {
    label: 'Facebook',
    caption: '@QuasarFramework',
    icon: 'public',
    link: 'https://facebook.quasar.dev'
  },
  {
    label: 'Quasar Awesome',
    caption: 'Community Quasar projects',
    icon: 'favorite',
    link: 'https://awesome.quasar.dev'
  }
]

const leftDrawerOpen = ref(false)

function toggleLeftDrawer () {
  leftDrawerOpen.value = !leftDrawerOpen.value
}
</script>
