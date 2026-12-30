<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()

const students = ref([
  { id: 1, name: 'Анна', grade: 75, group: 'БИВ-24-02', addedAt: '2026-09-10' },
  { id: 2, name: 'Борис', grade: 92, group: 'БИВ-24-01', addedAt: '2026-09-12' },
  { id: 3, name: 'Вера', grade: 84, group: 'БИВ-24-01', addedAt: '2026-10-03' },
])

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

    if (!input || !Number.isFinite(grade) || grade < 0 || grade > 100) {
      $q.notify({ type: 'negative', message: 'Введите число от 0 до 100' })
      return
    }

    student.grade = grade
    $q.notify({ type: 'positive', message: 'Оценка обновлена' })
  })
}
</script>

<template>
  <q-page padding>
    <q-table
      v-model:pagination="pagination"
      title="Студенты"
      :rows="students"
      :columns="columns"
      row-key="id"
    >
      <template #body-cell-actions="props">
        <q-td :props="props">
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
