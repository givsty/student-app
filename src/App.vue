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
const shoppingName = ref('')
const shoppingItems = ref([])
const shoppingCount = computed(() => shoppingItems.value.length)

let nextShoppingId = 1

function addShoppingItem() {
  const name = shoppingName.value.trim()
  if (!name) return

  shoppingItems.value.push({ id: nextShoppingId++, name })
  shoppingName.value = ''
}

function removeShoppingItem(id) {
  shoppingItems.value = shoppingItems.value.filter((item) => item.id !== id)
}
const courses = [
  { id: 1, title: 'Основы Vue', category: 'Программирование' },
  { id: 2, title: 'Дизайн интерфейсов', category: 'Дизайн' },
  { id: 3, title: 'Анализ данных', category: 'Данные' },
]

const courseQuery = ref('')
const courseCategory = ref('')

const filteredCourses = computed(() => {
  const query = courseQuery.value.trim().toLowerCase()

  return courses.filter((item) => {
    const matchesTitle = item.title.toLowerCase().includes(query)
    const matchesCategory =
      courseCategory.value === '' || item.category === courseCategory.value

    return matchesTitle && matchesCategory
  })
})
const students = ref([
  { id: 1, name: 'Анна', score: 55 },
  { id: 2, name: 'Борис', score: 75 },
  { id: 3, name: 'Вера', score: 90 },
])

const gradeStats = computed(() => {
  const scores = students.value.map((student) => student.score)

  if (scores.length === 0) {
    return { max: '—', min: '—', average: '—', passed: 0 }
  }

  const total = scores.reduce((sum, score) => sum + score, 0)

  return {
    max: Math.max(...scores),
    min: Math.min(...scores),
    average: (total / scores.length).toFixed(1),
    passed: scores.filter((score) => score >= 60).length,
  }
})

const changeStudentScore = (student, delta) => {
  student.score = Math.max(0, Math.min(100, student.score + delta))
}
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
    <section>
  <h2>Список покупок</h2>

  <form @submit.prevent="addShoppingItem">
    <label>
      Покупка
      <input v-model="shoppingName" type="text" />
    </label>
    <button type="submit">Добавить</button>
  </form>

  <p>Покупок: {{ shoppingCount }}</p>

  <p v-if="shoppingCount === 0">Список пуст</p>
  <ul v-else>
    <li v-for="item in shoppingItems" :key="item.id">
      {{ item.name }}
      <button type="button" @click="removeShoppingItem(item.id)">Удалить</button>
    </li>
  </ul>
</section>
<section>
  <h2>Каталог курсов</h2>

  <label>
    Поиск по названию
    <input v-model="courseQuery" type="search" />
  </label>

  <label>
    Категория
    <select v-model="courseCategory">
      <option value="">Все</option>
      <option value="Программирование">Программирование</option>
      <option value="Дизайн">Дизайн</option>
      <option value="Данные">Данные</option>
    </select>
  </label>

  <p v-if="filteredCourses.length === 0">Курсы не найдены</p>
  <ul v-else>
    <li v-for="item in filteredCourses" :key="item.id">
      {{ item.title }} — {{ item.category }}
    </li>
  </ul>
</section>
<section>
  <h2>Статистика оценок</h2>

  <p>Максимум: {{ gradeStats.max }}</p>
  <p>Минимум: {{ gradeStats.min }}</p>
  <p>Средняя: {{ gradeStats.average }}</p>
  <p>Сдали: {{ gradeStats.passed }}</p>

  <ul>
    <li v-for="student in students" :key="student.id">
      {{ student.name }} — {{ student.score }}
      <button type="button" @click="changeStudentScore(student, 5)">+5</button>
      <button type="button" @click="changeStudentScore(student, -5)">−5</button>
    </li>
  </ul>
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
