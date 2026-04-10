import { useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { getApiErrorMessage } from '../utils/format'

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

  const redirectTo = location.state?.from?.pathname ?? '/'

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

  return (
    <div className="auth-page">
      <div className="auth-card">
        <section className="auth-hero">
          <div className="brand-mark">Birdie Social</div>
          <div className="stack">
            <h1>Seu feed protegido, rapido e pronto para integrar.</h1>
            <p>
              Cliente React + Vite preparado para autenticar com JWT, carregar o
              feed, publicar tweets, responder, curtir e seguir outros usuarios.
            </p>
          </div>
          <ul>
            <li>Rotas protegidas com redirecionamento automatico.</li>
            <li>Perfil proprio e perfil de outros usuarios.</li>
            <li>Pagina Explorar com conteudo estatico inspirado no prototipo.</li>
          </ul>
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
                  placeholder="nomeusuario"
                />
              </div>
              <div className="field">
                <label htmlFor="password">Senha</label>
                <input
                  id="password"
                  type="password"
                  value={loginForm.password}
                  onChange={(event) => setLoginForm((current) => ({ ...current, password: event.target.value }))}
                  placeholder="senha123"
                />
              </div>
              <button type="submit" className="primary-button" disabled={status.loading}>
                {status.loading ? 'Entrando...' : 'Entrar'}
              </button>
              <p className="helper-text">
                O backend fornecido usa `username` no login. Se sua API aceitar email tambem, voce pode manter este mesmo campo.
              </p>
            </form>
          ) : (
            <form className="form-grid" onSubmit={handleRegisterSubmit}>
              <div className="field">
                <label htmlFor="name">Nome</label>
                <input
                  id="name"
                  value={registerForm.name}
                  onChange={(event) => setRegisterForm((current) => ({ ...current, name: event.target.value }))}
                  placeholder="Nome do Usuario"
                />
              </div>
              <div className="field">
                <label htmlFor="register-username">Username</label>
                <input
                  id="register-username"
                  value={registerForm.username}
                  onChange={(event) => setRegisterForm((current) => ({ ...current, username: event.target.value }))}
                  placeholder="nomeusuario"
                />
              </div>
              <div className="field">
                <label htmlFor="register-password">Senha</label>
                <input
                  id="register-password"
                  type="password"
                  value={registerForm.password}
                  onChange={(event) => setRegisterForm((current) => ({ ...current, password: event.target.value }))}
                  placeholder="senha123"
                />
              </div>
              <div className="field">
                <label htmlFor="imageUrl">URL da imagem</label>
                <input
                  id="imageUrl"
                  value={registerForm.imageUrl}
                  onChange={(event) => setRegisterForm((current) => ({ ...current, imageUrl: event.target.value }))}
                  placeholder="https://exemplo.com/imagem.jpg"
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
