import { api } from './api'

export async function getFeed() {
  const { data } = await api.get('/feed')
  return Array.isArray(data) ? data : []
}

export async function getUserTweets(userId) {
  const { data } = await api.get(`/users/${userId}/tweets`)
  return Array.isArray(data) ? data : []
}

export async function getTweetById(id) {
  const { data } = await api.get(`/tweets/${id}`)
  return data
}

export async function createTweet(payload) {
  const { data } = await api.post('/tweets', payload)
  return data
}

export async function createReply(payload) {
  const { data } = await api.post('/replies', payload)
  return data
}

export async function deleteTweet(id) {
  await api.delete(`/tweets/${id}`)
}
