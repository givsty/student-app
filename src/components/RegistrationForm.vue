<script setup>
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const age = ref(null)
const agreed = ref(false)
const submitted = ref(null)

function submitRegistration() {
  if (!agreed.value) return

  submitted.value = {
    name: name.value.trim(),
    email: email.value.trim(),
    age: age.value,
  }
}

function resetRegistration() {
  name.value = ''
  email.value = ''
  age.value = null
  agreed.value = false
  submitted.value = null
}
</script>

<template>
  <section>
    <h2 class="text-h5">Регистрация</h2>

    <q-form
      class="q-gutter-md"
      @submit="submitRegistration"
      @reset="resetRegistration"
    >
      <q-input
        v-model="name"
        label="Имя"
        outlined
        :rules="[(value) => value.trim().length >= 2 || 'Введите хотя бы 2 символа']"
      />

      <q-input
        v-model="email"
        label="Почта"
        outlined
        :rules="[(value) => (value.includes('@') && value.includes('.')) || 'Введите почту с @ и точкой']"
      />

      <q-input
        v-model.number="age"
        type="number"
        label="Возраст"
        outlined
        :rules="[(value) => (value >= 18 && value <= 100) || 'Введите возраст от 18 до 100']"
      />

      <q-toggle v-model="agreed" label="Согласен с условиями" />

      <div class="q-gutter-sm">
        <q-btn type="submit" color="primary" label="Отправить" :disable="!agreed" />
        <q-btn type="reset" flat label="Очистить" />
      </div>
    </q-form>

    <q-banner v-if="submitted" class="q-mt-md bg-positive text-white">
      Регистрация прошла успешно. {{ submitted.name }},
      {{ submitted.email }}, возраст {{ submitted.age }}.
    </q-banner>
  </section>
</template>