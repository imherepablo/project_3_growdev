import { useMemo, useState } from 'react'
import { loginRequest, registerRequest } from '../services/auth'
import { clearStoredAuth, getStoredAuth, saveStoredAuth } from '../utils/storage'
import { AuthContext } from './auth-context'

function normalizeAuthResponse(response) {
  const payload = response?.data ?? response
  const authPayload = payload?.data ?? payload
  const token =
    authPayload?.authToken ??
    authPayload?.token ??
    authPayload?.accessToken ??
    authPayload?.jwt ??
    null
  const user = authPayload?.authUser ?? authPayload?.user ?? authPayload?.profile ?? null

  return { token, user }
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => getStoredAuth())

  const login = async (credentials) => {
    const response = await loginRequest(credentials)
    const nextAuth = normalizeAuthResponse(response)
    setAuth(nextAuth)
    saveStoredAuth(nextAuth)
    return response
  }

  const register = async (payload) => {
    const response = await registerRequest(payload)
    let nextAuth = normalizeAuthResponse(response)

    // Some backends create the account but do not return auth credentials on register.
    if (!nextAuth.token && payload?.username && payload?.password) {
      const loginResponse = await loginRequest({
        username: payload.username,
        password: payload.password,
      })
      nextAuth = normalizeAuthResponse(loginResponse)
    }

    setAuth(nextAuth)
    saveStoredAuth(nextAuth)
    return response
  }

  const logout = () => {
    setAuth({ token: null, user: null })
    clearStoredAuth()
  }

  const value = useMemo(
    () => ({
      token: auth?.token ?? null,
      user: auth?.user ?? null,
      isAuthenticated: Boolean(auth?.token),
      isBootstrapping: false,
      login,
      register,
      logout,
    }),
    [auth],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
