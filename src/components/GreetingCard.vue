<script setup>
defineProps({
  name: { type: String, required: true },
  age: { type: Number, default: 18 },
  role: { type: String, default: 'Студент' },
})
</script>

<template>
  <article>
    <h3>Привет, {{ name }}!</h3>
    <p>Возраст: {{ age }}</p>
    <p>Роль: {{ role }}</p>
  </article>
</template>