<script setup>
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import StudentsLoadState from '@/components/StudentsLoadState.vue'
import { storeToRefs } from 'pinia'
import { PASS_GRADE, useStudentsStore } from '@/stores/students.js'

const $q = useQuasar()
const route = useRoute()
const router = useRouter()
const studentsStore = useStudentsStore()
const { students, loading, loaded, loadError, saving } = storeToRefs(studentsStore)
const studentIndex = computed(() =>
  students.value.findIndex(({ id }) => String(id) === route.params.id),
)
const student = computed(() => students.value[studentIndex.value])
const passed = computed(() => (student.value?.grade ?? 0) >= PASS_GRADE)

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

async function raiseGrade() {
  const saved = await studentsStore.increaseGrade(student.value.id)
  $q.notify({
    type: saved ? 'positive' : 'negative',
    message: saved ? 'Оценка обновлена' : 'Не удалось сохранить оценку',
  })
}

watch(
  [() => route.params.id, student, loaded, loading, loadError],
  ([id, currentStudent, hasLoaded, isLoading, error], _, onCleanup) => {
    if (!id || currentStudent || !hasLoaded || isLoading || error) return

    const timeout = setTimeout(goToStudents, 3000)
    onCleanup(() => clearTimeout(timeout))
  },
  { immediate: true },
)
</script>

<template>
  <q-page padding>
    <StudentsLoadState v-if="loading || !loaded || loadError" class="q-mb-md" />
    <q-card v-if="student" flat bordered>
      <q-card-section>
        <h1 class="text-h5 q-mt-none q-mb-md">{{ student.name }}</h1>
        <p>Статус: {{ student.status || 'Активен' }}</p>
        <p v-if="student.leaveEnd">Окончание отпуска: {{ student.leaveEnd }}</p>
        <p v-if="student.expulsionReason">Причина отчисления: {{ student.expulsionReason }}</p>
        <p>Оценка: {{ student.grade }}</p>
        <q-badge :text-color="passed ? 'black' : 'white'" :color="passed ? 'positive' : 'negative'">
          {{ passed ? 'Сдал' : 'Не сдал' }}
        </q-badge>
      </q-card-section>

      <q-card-actions>
        <q-btn
          color="primary"
          no-caps
          label="Повысить оценку на 5"
          :disable="student.grade >= 100 || loading"
          :loading="saving"
          @click="raiseGrade"
        />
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

    <q-banner v-else-if="loaded && !loading && !loadError" class="student-error-banner" role="alert">
      Студент не найден. Через 3 секунды откроется список студентов.
    </q-banner>

    <q-btn class="q-mt-md" color="primary" label="Назад к списку" no-caps @click="goToStudents" />
  </q-page>
</template>
