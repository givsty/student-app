import { api } from './api.js'

export async function findAccount(username, password) {
  try {
    const { data } = await api.get('/users', { params: { username } })
    return data.find(account => account.username === username && account.password === password)
  } catch {
    throw new Error('Не удалось проверить данные входа. Проверьте подключение к учебному серверу и повторите попытку.')
  }
}
