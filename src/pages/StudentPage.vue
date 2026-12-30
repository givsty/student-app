<script setup>
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { students } from '@/data/students.js'

const route = useRoute()
const router = useRouter()
const studentIndex = computed(() =>
  students.value.findIndex(({ id }) => String(id) === route.params.id),
)
const student = computed(() => students.value[studentIndex.value])
const passed = computed(() => (student.value?.grade ?? 0) >= 60)

const previousStudent = computed(() => students.value[studentIndex.value - 1])
const nextStudent = computed(() =>
  student.value ? students.value[studentIndex.value + 1] : undefined,
)

function goToStudents() {
  router.push('/students')
}

function goToStudent(target) {
  if (!target) return

  router.push({ name: 'student-details', params: { id: target.id } })
}

watch(
  [() => route.params.id, student],
  ([id, currentStudent], _, onCleanup) => {
    if (!id || currentStudent) return

    const timeout = setTimeout(goToStudents, 3000)
    onCleanup(() => clearTimeout(timeout))
  },
  { immediate: true },
)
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

      <q-card-actions>
        <q-btn
          flat
          no-caps
          label="Предыдущий"
          :disable="!previousStudent"
          @click="goToStudent(previousStudent)"
        />
        <q-btn
          flat
          no-caps
          label="Следующий"
          :disable="!nextStudent"
          @click="goToStudent(nextStudent)"
        />
      </q-card-actions>
    </q-card>

    <q-banner v-else class="bg-red-1 text-negative" role="alert">
      Студент не найден. Через 3 секунды откроется список студентов.
    </q-banner>

    <q-btn class="q-mt-md" color="primary" label="Назад к списку" no-caps @click="goToStudents" />
  </q-page>
</template>
