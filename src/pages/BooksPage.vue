<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'
import { useLocalStorage } from '@/composables/useLocalStorage.js'

const $q = useQuasar()
const books = useLocalStorage('student-app-books', [
  { id: 'book-1', title: 'Хоббит', genre: 'Фэнтези', pages: 320, read: true },
  { id: 'book-2', title: 'Машина времени', genre: 'Фантастика', pages: 160, read: false },
])

const search = ref('')
const addDialogOpen = ref(false)
const title = ref('')
const genre = ref('')
const pages = ref(null)

const columns = [
  { name: 'title', label: 'Название', field: 'title', align: 'left', sortable: true },
  { name: 'genre', label: 'Жанр', field: 'genre', align: 'left' },
  { name: 'pages', label: 'Страниц', field: 'pages', sortable: true },
  { name: 'read', label: 'Прочитана', field: 'read', align: 'center' },
  { name: 'actions', label: 'Действия', field: () => '', align: 'right' },
]

function openAddDialog() {
  title.value = ''
  genre.value = ''
  pages.value = null
  addDialogOpen.value = true
}

function saveBook() {
  books.value.push({
    id: crypto.randomUUID(),
    title: title.value.trim(),
    genre: genre.value.trim(),
    pages: Number(pages.value),
    read: false,
  })

  addDialogOpen.value = false
  $q.notify({ type: 'positive', message: 'Книга добавлена' })
}

function confirmRemoveBook(book) {
  $q.dialog({
    title: 'Удалить книгу?',
    message: `«${book.title}» будет удалена из каталога.`,
    cancel: true,
  }).onOk(() => {
    books.value = books.value.filter((item) => item.id !== book.id)
    $q.notify({ type: 'positive', message: 'Книга удалена' })
  })
}
</script>

<template>
  <q-page padding>
    <div class="row items-center justify-between q-gutter-y-sm q-mb-md">
      <h1 class="text-h4 q-my-none">Каталог книг</h1>
      <q-btn color="primary" icon="add" label="Добавить книгу" no-caps @click="openAddDialog" />
    </div>

    <q-input v-model="search" class="q-mb-md" label="Поиск по каталогу" outlined dense clearable />

    <q-table
      :rows="books"
      :columns="columns"
      :filter="search"
      row-key="id"
      no-data-label="В каталоге пока нет книг"
      no-results-label="Книги не найдены"
      flat
      bordered
    >
      <template #body-cell-read="props">
        <q-td :props="props">
          <q-checkbox
            v-model="props.row.read"
            :aria-label="`Прочитана: ${props.row.title}`"
          />
        </q-td>
      </template>

      <template #body-cell-actions="props">
        <q-td :props="props">
          <q-btn
            flat
            dense
            no-caps
            color="negative"
            label="Удалить"
            @click="confirmRemoveBook(props.row)"
          />
        </q-td>
      </template>
    </q-table>

    <q-dialog v-model="addDialogOpen">
      <q-card style="width: 420px; max-width: 90vw">
        <q-card-section class="text-h6">Добавить книгу</q-card-section>

        <q-form @submit="saveBook">
          <q-card-section>
            <q-input
              v-model="title"
              label="Название"
              outlined
              :rules="[(value) => !!value.trim() || 'Введите название']"
            />
            <q-input
              v-model="genre"
              label="Жанр"
              outlined
              :rules="[(value) => !!value.trim() || 'Введите жанр']"
            />
            <q-input
              v-model.number="pages"
              type="number"
              min="1"
              step="1"
              label="Количество страниц"
              outlined
              :rules="[
                (value) =>
                  (Number.isInteger(Number(value)) && Number(value) > 0) ||
                  'Введите целое число страниц больше нуля',
              ]"
            />
          </q-card-section>

          <q-card-actions align="right">
            <q-btn v-close-popup flat label="Отмена" />
            <q-btn type="submit" color="primary" label="Сохранить" />
          </q-card-actions>
        </q-form>
      </q-card>
    </q-dialog>
  </q-page>
</template>
