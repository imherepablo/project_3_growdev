import { useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { getApiErrorMessage } from '../utils/format'

const acceptedImageTypes = ['image/jpeg', 'image/png', 'image/webp']

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(new Error('Falha ao ler arquivo de imagem.'))
    reader.readAsDataURL(file)
  })
}

const initialLoginForm = {
  username: '',
  password: '',
}

const initialRegisterForm = {
  name: '',
  username: '',
  password: '',
  imageUrl: '',
}

function LoginPage() {
  const { isAuthenticated, login, register } = useAuth()
  const location = useLocation()
  const [mode, setMode] = useState('login')
  const [loginForm, setLoginForm] = useState(initialLoginForm)
  const [registerForm, setRegisterForm] = useState(initialRegisterForm)
  const [status, setStatus] = useState({ error: '', success: '', loading: false })

  const redirectTo = '/'

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />
  }

  const handleLoginSubmit = async (event) => {
    event.preventDefault()
    try {
      setStatus({ error: '', success: '', loading: true })
      await login(loginForm)
      setStatus({ error: '', success: '', loading: false })
    } catch (error) {
      setStatus({
        error: getApiErrorMessage(error, 'Nao foi possivel realizar login.'),
        success: '',
        loading: false,
      })
    }
  }

  const handleRegisterSubmit = async (event) => {
    event.preventDefault()
    try {
      // Validações de comprimento mínimo
      if (registerForm.name.trim().length < 5) {
        setStatus({
          error: 'O nome deve ter no mínimo 5 caracteres.',
          success: '',
          loading: false,
        })
        return
      }

      if (registerForm.username.trim().length < 5) {
        setStatus({
          error: 'O username deve ter no mínimo 5 caracteres.',
          success: '',
          loading: false,
        })
        return
      }

      if (registerForm.password.length < 6) {
        setStatus({
          error: 'A senha deve ter no mínimo 6 caracteres.',
          success: '',
          loading: false,
        })
        return
      }

      setStatus({ error: '', success: '', loading: true })
      await register({
        ...registerForm,
        imageUrl: registerForm.imageUrl.trim() || undefined,
      })
      setStatus({
        error: '',
        success: 'Conta criada com sucesso. Voce ja entrou autenticado.',
        loading: false,
      })
    } catch (error) {
      setStatus({
        error: getApiErrorMessage(error, 'Nao foi possivel criar a conta.'),
        success: '',
        loading: false,
      })
    }
  }

  const handleImageFileChange = async (event) => {
    const file = event.target.files?.[0]

    if (!file) {
      setRegisterForm((current) => ({ ...current, imageUrl: '' }))
      return
    }

    if (!acceptedImageTypes.includes(file.type)) {
      setStatus((current) => ({
        ...current,
        error: 'Formato de imagem invalido. Use JPG, PNG ou WEBP.',
        success: '',
      }))
      event.target.value = ''
      return
    }

    try {
      const imageAsDataUrl = await readFileAsDataUrl(file)
      setRegisterForm((current) => ({ ...current, imageUrl: imageAsDataUrl }))
      setStatus((current) => ({ ...current, error: '' }))
    } catch {
      setStatus((current) => ({
        ...current,
        error: 'Nao foi possivel carregar a imagem selecionada.',
        success: '',
      }))
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <section className="auth-hero">
          <div className="brand-mark">GrowTwitter</div>
          <div className="stack">
            <h1>Entre em segundos e acompanhe o que importa.</h1>
            <p>
              Uma tela de acesso simples para entrar, criar conta e comecar a usar
              o GrowTwitter sem atrito.
            </p>
          </div>
          <p className="helper-text">Seu login fica protegido com autenticacao JWT.</p>
        </section>

        <section className="auth-panel">
          <div className="auth-tabs">
            <button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>
              Entrar
            </button>
            <button type="button" className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>
              Criar conta
            </button>
          </div>

          {status.error ? <div className="error-banner">{status.error}</div> : null}
          {status.success ? <div className="success-banner">{status.success}</div> : null}

          {mode === 'login' ? (
            <form className="form-grid" onSubmit={handleLoginSubmit}>
              <div className="field">
                <label htmlFor="username">Username ou email</label>
                <input
                  id="username"
                  value={loginForm.username}
                  onChange={(event) => setLoginForm((current) => ({ ...current, username: event.target.value }))}
                  placeholder="Seu @usuario ou email"
                />
              </div>
              <div className="field">
                <label htmlFor="password">Senha</label>
                <input
                  id="password"
                  type="password"
                  value={loginForm.password}
                  onChange={(event) => setLoginForm((current) => ({ ...current, password: event.target.value }))}
                  placeholder="Sua senha"
                />
              </div>
              <button type="submit" className="primary-button" disabled={status.loading}>
                {status.loading ? 'Entrando...' : 'Entrar'}
              </button>
            </form>
          ) : (
            <form className="form-grid" onSubmit={handleRegisterSubmit}>
              <div className="field">
                <label htmlFor="name">Nome</label>
                <input
                  id="name"
                  value={registerForm.name}
                  onChange={(event) => setRegisterForm((current) => ({ ...current, name: event.target.value }))}
                  placeholder="Como devo te chamar?"
                />
              </div>
              <div className="field">
                <label htmlFor="register-username">Username</label>
                <input
                  id="register-username"
                  value={registerForm.username}
                  onChange={(event) => setRegisterForm((current) => ({ ...current, username: event.target.value }))}
                  placeholder="Crie seu @usuario"
                />
              </div>
              <div className="field">
                <label htmlFor="register-password">Senha</label>
                <input
                  id="register-password"
                  type="password"
                  value={registerForm.password}
                  onChange={(event) => setRegisterForm((current) => ({ ...current, password: event.target.value }))}
                  placeholder="Crie uma senha segura"
                />
              </div>
              <button type="submit" className="primary-button" disabled={status.loading}>
                {status.loading ? 'Criando conta...' : 'Criar conta'}
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  )
}

export default LoginPage
