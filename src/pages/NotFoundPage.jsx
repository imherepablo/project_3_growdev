import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className="auth-page">
      <div className="auth-card" style={{ gridTemplateColumns: '1fr' }}>
        <section className="auth-panel">
          <h1 className="section-title">Pagina nao encontrada</h1>
          <p className="muted-text">A rota que voce tentou acessar nao existe nesta aplicacao.</p>
          <Link to="/" className="primary-button" style={{ display: 'inline-flex', marginTop: 20 }}>
            Voltar ao inicio
          </Link>
        </section>
      </div>
    </div>
  )
}

export default NotFoundPage
