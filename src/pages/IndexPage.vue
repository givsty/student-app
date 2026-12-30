<template>
  <q-page padding>
    <div class="column q-gutter-md">
      <StudentsLoadState />
      <q-card v-if="loaded" flat bordered>
        <q-card-section>
          <h1 class="text-h5 q-mt-none q-mb-md">Статистика студентов</h1>
          <p>Не сдали: {{ failedCount }}</p>
          <p v-if="bestStudent">Лучший студент: {{ bestStudent.name }} — {{ bestStudent.grade }}</p>
          <p v-else>В списке пока нет студентов.</p>
          <q-btn color="primary" no-caps label="К таблице студентов" :to="{ name: 'students' }" />
        </q-card-section>
      </q-card>
      <ProfileCard />
      <RegistrationForm />
      <CourseGrid />
    </div>
  </q-page>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useStudentsStore } from '@/stores/students.js'
import ProfileCard from '@/components/ProfileCard.vue'
import RegistrationForm from '@/components/RegistrationForm.vue'
import CourseGrid from '@/components/CourseGrid.vue'
import StudentsLoadState from '@/components/StudentsLoadState.vue'

const { failedCount, bestStudent, loaded } = storeToRefs(useStudentsStore())
</script>
