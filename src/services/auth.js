import { api } from './api'
import { unwrapResponse } from './response'

export async function loginRequest(payload) {
  const { data } = await api.post('/auth/login', payload)
  return unwrapResponse(data)
}

export async function registerRequest(payload) {
  const { data } = await api.post('/auth/register', payload)
  return unwrapResponse(data)
}
