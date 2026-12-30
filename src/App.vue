<script setup>
import { computed, ref } from 'vue'

const title = ref('Игорь')
const university = 'МИСИС'
const course = '2'

function changeTitle() {
  title.value = 'Заголовок изменён'
}
const count = ref(0)
const step = ref(1)
const validStep = computed(() => Number.isInteger(step.value) && step.value > 0)

function increase() {
  count.value = Math.min(20, count.value + step.value)
}

function decrease() {
  count.value = Math.max(0, count.value - step.value)
}
const username = ref('')
const nameLength = computed(() => username.value.length)
const toggleTheme =  ref(false)
const score = ref(null)
</script>

<template>
  <main>
    <h1>{{ title }}</h1>
    <p>{{ university }}, {{ course }}-й курс</p>
    <button type="button" @click="changeTitle">Изменить заголовок</button>

    <section class="counter">
      <label>
        Шаг
        <input v-model.number="step" type="number" min="1" step="1" />
      </label>

      <p>Счётчик: {{ count }}</p>

      <div class="counter-actions">
        <button type="button" @click="increase" :disabled="count === 20 || !validStep">
          Увеличить
        </button>
        <button type="button" @click="decrease" :disabled="count === 0 || !validStep">
          Уменьшить
        </button>
      </div>
    </section>
    <section>
        <label>
            Имя пользователя
            <input v-model="username" type="text" />
        </label>

        <p>Привет, {{ username || 'гость' }}!</p>
        <p :class="{ 'name-length-warning': nameLength >= 12 }">
            Символов: {{ nameLength }}
        </p>

        <button type="button" :disabled="nameLength < 4">Регистрация</button>
    </section>
    <section class="theme-preview" :class="{ 'theme-preview--dark': toggleTheme }">
        <button type="button" @click="toggleTheme = !toggleTheme">
        {{ toggleTheme ? 'Включить светлый режим' : 'Включить тёмный режим' }}
        </button>
    </section>
    <section>
        <label>
            Оценка
            <input v-model.number="score" type="number" />
        </label>

        <p v-if="score === null || score === ''">Введите оценку</p>
        <p v-else-if="score < 0 || score > 100">Ошибка: число от 0 до 100</p>
        <p v-else-if="score >= 90">Отлично</p>
        <p v-else-if="score >= 75">Хорошо</p>
        <p v-else-if="score >= 60">Удовлетворительно</p>
        <p v-else>Не сдал</p>
    </section>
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
