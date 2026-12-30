<script setup>
import { computed, ref } from 'vue'
import { useQuasar } from 'quasar'
import { storeToRefs } from 'pinia'
import { useStudentsStore } from '@/stores/students.js'

const $q = useQuasar()
const studentsStore = useStudentsStore()
const { students } = storeToRefs(studentsStore)

const search = ref('')
const filteredStudents = computed(() => {
  const keyword = (search.value ?? '').trim().toLowerCase()

  return students.value.filter((student) => student.name.toLowerCase().includes(keyword))
})

const columns = [
  { name: 'name', label: 'Имя', field: 'name', align: 'left' },
  { name: 'grade', label: 'Оценка', field: 'grade', sortable: true },
  { name: 'group', label: 'Группа', field: 'group', sortable: true, align: 'left' },
  {
    name: 'addedAt',
    label: 'Добавлен',
    field: 'addedAt',
    format: (value) => value.split('-').reverse().join('.'),
  },
  { name: 'actions', label: 'Действия', field: () => '', align: 'right' },
]

const pagination = ref({
  sortBy: 'grade',
  descending: true,
})

function editGrade(student) {
  $q.dialog({
    title: 'Изменить оценку',
    message: `Студент: ${student.name}`,
    prompt: {
      model: String(student.grade),
      type: 'text',
    },
    cancel: true,
  }).onOk((value) => {
    const input = String(value ?? '').trim()
    const grade = Number(input)

    if (!input || !studentsStore.setGrade(student.id, grade)) {
      $q.notify({ type: 'negative', message: 'Введите число от 0 до 100' })
      return
    }

    $q.notify({ type: 'positive', message: 'Оценка обновлена' })
  })
}
</script>

<template>
  <q-page padding>
    <q-input
      v-model="search"
      class="q-mb-md"
      label="Поиск по имени"
      outlined
      clearable
    />

    <q-table
      v-model:pagination="pagination"
      title="Студенты"
      :rows="filteredStudents"
      no-data-label="Студенты не найдены"
      :columns="columns"
      row-key="id"
    >
      <template #body-cell-actions="props">
        <q-td :props="props">
          <q-btn
            flat
            dense
            no-caps
            color="primary"
            label="Подробнее"
            :to="{ name: 'student-details', params: { id: props.row.id } }"
          />
          <q-btn
            flat
            round
            dense
            icon="grade"
            aria-label="Изменить оценку"
            @click="editGrade(props.row)"
          />
        </q-td>
      </template>
    </q-table>
  </q-page>
</template>
