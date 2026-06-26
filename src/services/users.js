import { api } from './api'
import { unwrapResponse } from './response'

export async function getUserById(userId) {
  const { data } = await api.get(`/users/${userId}`)
  return unwrapResponse(data)
}

export async function getFollowers() {
  const { data } = await api.get('/followers')
  return unwrapResponse(data)
}

export async function followUser(userId) {
  const { data } = await api.post('/followers', { userId })
  return unwrapResponse(data)
}

export async function unfollowUser(userId) {
  await api.delete('/followers', { data: { userId } })
}
