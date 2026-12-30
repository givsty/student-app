import { computed } from 'vue'
import { defineStore } from 'pinia'
import { initialStudents } from '../data/students.js'
import { useLocalStorage } from '../composables/useLocalStorage.js'

export const PASS_GRADE = 60

export const useStudentsStore = defineStore('students', () => {
  const students = useLocalStorage(
    'student-app-students',
    initialStudents.map((student) => ({ ...student })),
  )

  const failedCount = computed(() =>
    students.value.filter((student) => student.grade < PASS_GRADE).length,
  )

  const bestStudent = computed(() =>
    students.value.reduce(
      (best, student) => (!best || student.grade > best.grade ? student : best),
      null,
    ),
  )

  function setGrade(id, grade) {
    if (!Number.isFinite(grade) || grade < 0 || grade > 100) return false

    const student = students.value.find((item) => item.id === id)
    if (!student) return false

    student.grade = grade
    return true
  }

  function increaseGrade(id) {
    const student = students.value.find((item) => item.id === id)
    if (!student || student.grade >= 100) return false

    student.grade = Math.min(100, student.grade + 5)
    return true
  }

  return { students, failedCount, bestStudent, setGrade, increaseGrade }
})
