<script setup>
import GreetingCard from './components/GreetingCard.vue'
import { computed, ref } from 'vue'
import CounterButton from './components/CounterButton.vue'
import InfoBox from './components/InfoBox.vue'

const appleCount = ref(0)
const pearCount = ref(0)
const fruitTotal = computed(() => appleCount.value + pearCount.value)
const people = [
  { id: 1, name: 'Анна', age: 20, role: 'Староста' },
  { id: 2, name: 'Борис', age: 21, role: 'Наставник' },
  { id: 3, name: 'Вера' },
]
import TodoItem from './components/TodoItem.vue'
import { useLocalStorage } from './composables/useLocalStorage.js'

const todos = useLocalStorage('student-app-todos', [])
const todoTitle = ref('')

const remainingTodos = computed(() => todos.value.filter((todo) => !todo.done).length)
const hasCompletedTodos = computed(() => todos.value.some((todo) => todo.done))

function addTodo() {
  const title = todoTitle.value.trim()
  if (!title) return

  todos.value.push({ id: crypto.randomUUID(), title, done: false })
  todoTitle.value = ''
}

function toggleTodo(id) {
  const todo = todos.value.find((item) => item.id === id)
  if (todo) todo.done = !todo.done
}

function removeTodo(id) {
  todos.value = todos.value.filter((todo) => todo.id !== id)
}

function clearCompletedTodos() {
  todos.value = todos.value.filter((todo) => !todo.done)
}
</script>

<template>
        <InfoBox>
    <p>Этот блок использует заголовок по умолчанию.</p>
    </InfoBox>

    <InfoBox>
    <template #header>Расписание</template>
    <p>Занятие начинается в 10:00.</p>
    </InfoBox>

    <InfoBox>
    <template #header>Практика</template>
    <p>Сегодня разбираем слоты Vue.</p>
    <template #footer>Занятие 3</template>
    </InfoBox>
    <section>
  <h2>Счётчики фруктов</h2>

  <CounterButton label="Яблоки" :step="5" @change="appleCount = $event" />
  <CounterButton label="Груши" :step="5" @change="pearCount = $event" />

  <p>Всего: {{ fruitTotal }}</p>
</section>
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

  <section>
  <h2>Список задач</h2>

  <form @submit.prevent="addTodo">
    <label>
      Новая задача
      <input v-model="todoTitle" type="text" />
    </label>
    <button type="submit">Добавить</button>
  </form>

  <p>Осталось: {{ remainingTodos }}</p>

  <ul>
    <TodoItem
      v-for="todo in todos"
      :key="todo.id"
      :todo="todo"
      @toggle="toggleTodo"
      @remove="removeTodo"
    />
  </ul>

  <button v-if="hasCompletedTodos" type="button" @click="clearCompletedTodos">
    Очистить выполненные
  </button>
</section>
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
