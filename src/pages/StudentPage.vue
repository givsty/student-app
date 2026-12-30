<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { students } from '@/data/students.js'

const route = useRoute()
const router = useRouter()
const student = computed(() => students.value.find(({ id }) => String(id) === route.params.id))
const passed = computed(() => (student.value?.grade ?? 0) >= 60)

function goToStudents() {
  router.push('/students')
}
</script>

<template>
  <q-page padding>
    <q-card v-if="student" flat bordered>
      <q-card-section>
        <h1 class="text-h5 q-mt-none q-mb-md">{{ student.name }}</h1>
        <p>Оценка: {{ student.grade }}</p>
        <q-badge :color="passed ? 'positive' : 'negative'">
          {{ passed ? 'Сдал' : 'Не сдал' }}
        </q-badge>
      </q-card-section>
    </q-card>

    <q-banner v-else class="bg-red-1 text-negative" role="alert">
      Студент не найден.
    </q-banner>

    <q-btn class="q-mt-md" color="primary" label="Назад к списку" no-caps @click="goToStudents" />
  </q-page>
</template>
