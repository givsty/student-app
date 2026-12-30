<script setup>
import { ref } from 'vue'

const title = ref('Игорь')
const university = 'МИСИС'
const course = '2'

function changeTitle() {
  title.value = 'Заголовок изменён'
}
</script>

<template>
  <main>
    <h1>{{ title }}</h1>
    <p>{{ university }}, {{ course }}-й курс</p>
    <button type="button" @click="changeTitle">Изменить заголовок</button>
  </main>
</template>

<style scoped>
</style>
