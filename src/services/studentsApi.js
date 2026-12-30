import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env?.DEV ? '/api' : 'http://localhost:3001',
  timeout: 5000,
})

export async function getStudents() {
  const { data } = await api.get('/students')
  return data
}

export async function createStudent(student) {
  const { data } = await api.post('/students', student)
  return data
}

export async function patchStudent(id, changes) {
  const { data } = await api.patch(`/students/${id}`, changes)
  return data
}

export async function deleteStudent(id) {
  await api.delete(`/students/${id}`)
}
