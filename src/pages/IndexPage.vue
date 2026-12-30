<template>
  <q-page padding>
    <div class="column q-gutter-md">
      <ProfileCard />
      <RegistrationForm />
      <CourseGrid />
    </div>
  </q-page>
</template>

<script setup>
import ProfileCard from '@/components/ProfileCard.vue'
import RegistrationForm from '@/components/RegistrationForm.vue'
import CourseGrid from '@/components/CourseGrid.vue'
</script>
