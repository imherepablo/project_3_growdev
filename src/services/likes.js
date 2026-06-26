import { api } from './api'
import { unwrapResponse } from './response'

export async function likeTweet(tweetId) {
  const { data } = await api.post('/likes', { tweetId })
  return unwrapResponse(data)
}

export async function unlikeTweet(tweetId) {
  await api.delete('/likes', { data: { tweetId } })
}
