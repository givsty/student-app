<script setup>
import { storeToRefs } from 'pinia'
import { useStudentsStore } from '@/stores/students.js'

const studentsStore = useStudentsStore()
const { loading, loaded, loadError, saving } = storeToRefs(studentsStore)
</script>

<template>
  <q-banner v-if="loadError" class="bg-red-1 text-negative" role="alert">
    {{ loadError }}
    <template #action>
      <q-btn
        flat
        no-caps
        label="Повторить загрузку"
        :disable="saving"
        @click="studentsStore.loadStudents()"
      />
    </template>
  </q-banner>
  <div v-else-if="loading || !loaded" class="row items-center q-gutter-sm" role="status">
    <q-spinner color="primary" size="24px" />
    <span>Загрузка студентов…</span>
  </div>
</template>
