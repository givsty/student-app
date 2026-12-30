<script setup>
import GreetingCard from './components/GreetingCard.vue'

const people = [
  { id: 1, name: 'Анна', age: 20, role: 'Староста' },
  { id: 2, name: 'Борис', age: 21, role: 'Наставник' },
  { id: 3, name: 'Вера' },
]
</script>

<template>
  <main>
    <h2>Карточки приветствия</h2>

    <GreetingCard
        v-for="person in people"
        :key="person.id"
        :name="person.name"
        :age="person.age"
        :role="person.role"
    />
  </main>
</template>

<style scoped>
main,
.counter {
  display: grid;
  justify-items: start;
  gap: 0.75rem;
}

.counter {
  margin-top: 1.5rem;
}

.counter-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.name-length-warning {
  color: #c62828;
}

.theme-preview {
  padding: 1rem;
  background-color: #f1f5f9;
  color: #172033;
}

.theme-preview--dark {
  background-color: #172033;
  color: #f1f5f9;
}
</style>
