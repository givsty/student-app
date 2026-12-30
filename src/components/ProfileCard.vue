<script setup>
import { ref } from 'vue'

const subscribed = ref(false)
const skills = ['Vue', 'JavaScript', 'Quasar']
</script>

<template>
  <q-card flat bordered>
    <q-card-section>
      <div class="text-h6">Игорь</div>
      <div class="text-subtitle2">Фронтенд-разработчик</div>

      <div class="q-mt-sm q-gutter-sm">
        <q-badge v-for="skill in skills" :key="skill" color="primary">
          {{ skill }}
        </q-badge>
      </div>
    </q-card-section>

    <q-card-actions>
      <q-btn
        :label="subscribed ? 'Вы подписаны' : 'Подписаться'"
        :color="subscribed ? 'positive' : 'primary'"
        :icon="subscribed ? 'check' : 'person_add'"
        @click="subscribed = !subscribed"
      />
      <q-btn flat label="Написать" />
    </q-card-actions>
  </q-card>
</template>