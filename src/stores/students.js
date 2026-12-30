import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { createStudent, deleteStudent, getStudents, patchStudent } from '../services/studentsApi.js'

export const PASS_GRADE = 60

export const useStudentsStore = defineStore('students', () => {
  const students = ref([])
  const loading = ref(false)
  const loaded = ref(false)
  const loadError = ref('')
  const saving = ref(false)

  const failedCount = computed(() =>
    students.value.filter((student) => student.grade < PASS_GRADE).length,
  )

  const bestStudent = computed(() =>
    students.value.reduce(
      (best, student) => (!best || student.grade > best.grade ? student : best),
      null,
    ),
  )

  async function loadStudents() {
    if (loading.value || saving.value) return false

    loading.value = true
    loadError.value = ''

    try {
      students.value = await getStudents()
      loaded.value = true
      return true
    } catch {
      loadError.value = 'Не удалось загрузить студентов.'
      return false
    } finally {
      loading.value = false
    }
  }

  async function saveChange(change) {
    if (saving.value || loading.value) return false

    saving.value = true
    try {
      await change()
      return true
    } catch {
      return false
    } finally {
      saving.value = false
    }
  }

  async function addStudent(student) {
    return saveChange(async () => {
      const created = await createStudent(student)
      students.value.push(created)
    })
  }

  async function updateStudent(id, changes) {
    const student = students.value.find((item) => item.id === id)
    if (!student) return false

    return saveChange(async () => {
      const updated = await patchStudent(id, changes)
      Object.assign(student, updated)
    })
  }

  async function removeStudent(id) {
    return saveChange(async () => {
      await deleteStudent(id)
      students.value = students.value.filter((student) => student.id !== id)
    })
  }

  async function setGrade(id, grade) {
    if (!Number.isFinite(grade) || grade < 0 || grade > 100) return false

    return updateStudent(id, { grade })
  }

  async function increaseGrade(id) {
    const student = students.value.find((item) => item.id === id)
    if (!student || student.grade >= 100) return false

    return setGrade(id, Math.min(100, student.grade + 5))
  }

  return {
    students,
    loading,
    loaded,
    loadError,
    saving,
    failedCount,
    bestStudent,
    loadStudents,
    addStudent,
    updateStudent,
    removeStudent,
    setGrade,
    increaseGrade,
  }
})
