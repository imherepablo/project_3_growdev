import { api } from './api'

export async function getUserById(userId) {
  const { data } = await api.get(`/users/${userId}`)
  return data
}

export async function getFollowers() {
  const { data } = await api.get('/followers')
  return data
}

export async function followUser(userId) {
  const { data } = await api.post('/followers', { userId })
  return data
}

export async function unfollowUser(userId) {
  await api.delete('/followers', { data: { userId } })
}
