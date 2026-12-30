<script setup>
import { ref } from 'vue'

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
]

const pagination = ref({
  sortBy: 'grade',
  descending: true,
})
</script>

<template>
  <q-page padding>
    <q-table
      v-model:pagination="pagination"
      title="Студенты"
      :rows="students"
      :columns="columns"
      row-key="id"
    />
  </q-page>
</template>