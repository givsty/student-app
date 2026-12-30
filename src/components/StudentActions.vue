<script setup>
defineProps({
  student: { type: Object, required: true },
  busy: Boolean,
})
defineEmits(['edit', 'remove'])
</script>

<template>
  <div class="row items-center">
    <q-btn flat dense no-caps color="primary" label="Подробнее"
      :to="{ name: 'student-details', params: { id: student.id } }" />
    <q-btn flat dense round icon="grade" aria-label="Изменить оценку"
      :disable="busy" @click="$emit('edit', student)" />
    <q-btn flat dense round icon="delete" color="negative" aria-label="Удалить студента"
      :disable="busy" @click="$emit('remove', student)" />
  </div>
</template>
