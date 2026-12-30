<script setup>
const courses = [
  { id: 1, title: 'Основы Vue', category: 'Программирование' },
  { id: 2, title: 'JavaScript для веба', category: 'Программирование' },
  { id: 3, title: 'Интерфейсы в Figma', category: 'Дизайн' },
  { id: 4, title: 'Типографика', category: 'Дизайн' },
  { id: 5, title: 'Анализ данных', category: 'Данные' },
  { id: 6, title: 'Основы SQL', category: 'Данные' },
]
</script>

<template>
  <section>
    <h2 class="text-h5">Курсы ({{ courses.length }})</h2>

    <div class="row q-col-gutter-md">
      <div
        v-for="course in courses"
        :key="course.id"
        class="col-12 col-sm-6 col-md-4"
      >
        <q-card flat bordered class="full-height">
          <q-card-section>
            <div class="text-h6">{{ course.title }}</div>
            <q-badge color="primary">{{ course.category }}</q-badge>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </section>
</template>