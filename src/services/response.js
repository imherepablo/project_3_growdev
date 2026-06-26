export function unwrapResponse(response) {
  return response?.data ?? response
}

export function unwrapListResponse(response) {
  const payload = unwrapResponse(response)
  return Array.isArray(payload) ? payload : []
}
