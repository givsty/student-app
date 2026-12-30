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
</style>
