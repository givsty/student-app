import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env?.DEV ? '/api' : 'http://localhost:3001',
  timeout: 5000,
})
