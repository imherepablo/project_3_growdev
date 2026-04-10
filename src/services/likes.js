import { api } from './api'

export async function likeTweet(tweetId) {
  const { data } = await api.post('/likes', { tweetId })
  return data
}

export async function unlikeTweet(tweetId) {
  await api.delete('/likes', { data: { tweetId } })
}
