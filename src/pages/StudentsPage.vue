<script setup>
import { computed, ref } from 'vue'
import { useQuasar } from 'quasar'
import { storeToRefs } from 'pinia'
import { useStudentsStore } from '@/stores/students.js'
import StudentActions from '@/components/StudentActions.vue'
import StudentsLoadState from '@/components/StudentsLoadState.vue'

const $q = useQuasar()
const studentsStore = useStudentsStore()
const { students, loading, loaded, saving } = storeToRefs(studentsStore)

const addDialogOpen = ref(false)
const step = ref(1)
const name = ref('')
const group = ref('')
const status = ref('Активен')
const leaveEnd = ref('')
const expulsionReason = ref('')
const draftGrade = ref(null)
const saveError = ref('')

const search = ref('')
const filteredStudents = computed(() => {
  const keyword = (search.value ?? '').trim().toLowerCase()

  return students.value.filter((student) => student.name.toLowerCase().includes(keyword))
})

const columns = [
  { name: 'name', label: 'Имя', field: 'name', align: 'left' },
  { name: 'grade', label: 'Оценка', field: 'grade', sortable: true },
  { name: 'group', label: 'Группа', field: 'group', sortable: true, align: 'left' },
  {
    name: 'addedAt',
    label: 'Добавлен',
    field: 'addedAt',
    format: (value) => value.split('-').reverse().join('.'),
  },
  { name: 'actions', label: 'Действия', field: () => '', align: 'right' },
]

const pagination = ref({
  sortBy: 'grade',
  descending: true,
})

function editGrade(student) {
  $q.dialog({
    title: 'Изменить оценку',
    message: `Студент: ${student.name}`,
    prompt: {
      model: String(student.grade),
      type: 'text',
    },
    cancel: true,
  }).onOk(async (value) => {
    const input = String(value ?? '').trim()
    const grade = Number(input)

    if (!input || !Number.isFinite(grade) || grade < 0 || grade > 100) {
      $q.notify({ type: 'negative', message: 'Введите число от 0 до 100' })
      return
    }

    const saved = await studentsStore.setGrade(student.id, grade)
    $q.notify({
      type: saved ? 'positive' : 'negative',
      message: saved ? 'Оценка обновлена' : 'Не удалось сохранить оценку',
    })
  })
}

function openAddDialog() {
  step.value = 1
  name.value = ''
  group.value = ''
  status.value = 'Активен'
  leaveEnd.value = ''
  expulsionReason.value = ''
  draftGrade.value = null
  saveError.value = ''
  addDialogOpen.value = true
}

async function saveStudent() {
  saveError.value = ''
  const saved = await studentsStore.addStudent({
    name: name.value.trim(),
    group: group.value.trim(),
    grade: Number(draftGrade.value),
    status: status.value,
    leaveEnd: status.value === 'Академический отпуск' ? leaveEnd.value : null,
    expulsionReason: status.value === 'Отчислен' ? expulsionReason.value.trim() : null,
    addedAt: new Date().toISOString().slice(0, 10),
  })

  if (!saved) {
    saveError.value = 'Не удалось сохранить студента. Повторите попытку.'
    $q.notify({ type: 'negative', message: saveError.value })
    return
  }

  addDialogOpen.value = false
  $q.notify({ type: 'positive', message: 'Студент добавлен' })
  if (!loaded.value) await studentsStore.loadStudents()
}

function confirmRemoval(student) {
  $q.dialog({
    title: 'Удалить студента?',
    message: `«${student.name}» будет удалён из списка.`,
    cancel: true,
  }).onOk(async () => {
    const removed = await studentsStore.removeStudent(student.id)
    $q.notify({
      type: removed ? 'positive' : 'negative',
      message: removed ? 'Студент удалён' : 'Не удалось удалить студента',
    })
  })
}
</script>

<template>
  <q-page padding>
    <q-btn
      class="q-mb-md"
      color="primary"
      icon="add"
      label="Добавить студента"
      no-caps
      :disable="saving || loading"
      @click="openAddDialog"
    />
    <StudentsLoadState class="q-mb-md" />

    <q-input
      v-if="loaded"
      v-model="search"
      class="q-mb-md"
      label="Поиск по имени"
      outlined
      clearable
    />

    <template v-if="loaded && $q.screen.xs">
      <h1 class="text-h6 q-my-sm">Студенты</h1>
      <q-list bordered separator>
        <q-item v-for="student in filteredStudents" :key="student.id" dense>
          <q-item-section class="q-py-xs">
            <q-item-label class="text-weight-medium">{{ student.name }}</q-item-label>
            <q-item-label caption>{{ student.group }} · Оценка {{ student.grade }}</q-item-label>
            <StudentActions :student="student" :busy="saving || loading"
            @edit="editGrade" @remove="confirmRemoval" />
          </q-item-section>
        </q-item>
        <q-item v-if="!filteredStudents.length"><q-item-section>Студенты не найдены</q-item-section></q-item>
      </q-list>
    </template>
    <q-table
      v-else-if="loaded"
      :grid="$q.screen.sm"
      v-model:pagination="pagination"
      title="Студенты"
      :rows="filteredStudents"
      no-data-label="Студенты не найдены"
      :columns="columns"
      row-key="id"
    >
      <template #item="props">
        <div class="col-6 q-pa-xs">
          <q-card flat bordered class="full-height">
            <q-card-section>
              <div class="text-subtitle1 text-weight-medium">{{ props.row.name }}</div>
              <div>{{ props.row.group }} · Оценка {{ props.row.grade }}</div>
              <div>{{ props.row.status || 'Активен' }}</div>
            </q-card-section>
            <q-card-actions>
              <StudentActions :student="props.row" :busy="saving || loading"
            @edit="editGrade" @remove="confirmRemoval" />
            </q-card-actions>
          </q-card>
        </div>
      </template>
      <template #body-cell-actions="props">
        <q-td :props="props">
          <StudentActions :student="props.row" :busy="saving || loading"
            @edit="editGrade" @remove="confirmRemoval" />
        </q-td>
      </template>
    </q-table>
    <q-dialog v-model="addDialogOpen" :persistent="saving">
      <q-card style="width: 600px; max-width: 96vw">
        <q-card-section class="text-h6">Добавить студента</q-card-section>

        <q-stepper v-model="step" flat :vertical="$q.screen.xs" :contracted="$q.screen.sm">
          <q-step :name="1" title="Личные данные" icon="person" :done="step > 1">
            <q-form @submit="step = 2">
              <q-input
                v-model="name"
                label="Имя"
                outlined
                :rules="[(value) => !!value.trim() || 'Введите имя']"
              />
              <q-stepper-navigation>
                <q-btn type="submit" color="primary" label="Далее" />
              </q-stepper-navigation>
            </q-form>
          </q-step>
          <q-step :name="2" title="Учебные данные" icon="school" :done="step > 2">
            <q-form @submit="step = 3">
              <q-input
                v-model="group"
                label="Группа"
                outlined
                :rules="[(value) => !!value.trim() || 'Введите группу']"
              />
              <q-select v-model="status" label="Статус" outlined
                :options="['Активен', 'Академический отпуск', 'Отчислен']" />
              <q-input v-if="status === 'Академический отпуск'" v-model="leaveEnd"
                type="date" label="Дата окончания отпуска" stack-label outlined
                :rules="[value => !!value || 'Укажите дату окончания отпуска']" />
              <q-input v-if="status === 'Отчислен'" v-model="expulsionReason"
                label="Причина отчисления" outlined
                :rules="[value => !!value.trim() || 'Укажите причину отчисления']" />
              <q-input
                v-model.number="draftGrade"
                type="number"
                label="Оценка"
                min="0"
                max="100"
                step="any"
                outlined
                :rules="[
                  (value) =>
                    (value != null && value !== '' && Number(value) >= 0 && Number(value) <= 100) ||
                    'Введите оценку от 0 до 100',
                ]"
              />
              <q-stepper-navigation>
                <q-btn type="submit" color="primary" label="Далее" />
                <q-btn flat label="Назад" @click="step = 1" />
              </q-stepper-navigation>
            </q-form>
          </q-step>
          <q-step :name="3" title="Подтверждение" icon="check">
            <p class="text-subtitle1 text-weight-medium">{{ name }}</p>
            <p>Группа: {{ group }} · Оценка: {{ draftGrade }}</p>
            <p>Статус: {{ status }}</p>
            <p v-if="status === 'Академический отпуск'">Окончание отпуска: {{ leaveEnd }}</p>
            <p v-if="status === 'Отчислен'">Причина отчисления: {{ expulsionReason }}</p>
            <q-banner v-if="saveError" class="student-error-banner" role="alert">{{ saveError }}</q-banner>
            <q-stepper-navigation>
              <q-btn color="primary" label="Сохранить" :loading="saving" @click="saveStudent" />
              <q-btn flat label="Назад" :disable="saving" @click="step = 2" />
            </q-stepper-navigation>
          </q-step>
        </q-stepper>
        <q-card-actions align="right">
          <q-btn v-close-popup flat label="Отмена" :disable="saving" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>
