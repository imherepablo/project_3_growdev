const exploreItems = [
  {
    title: 'Arquitetura limpa no frontend',
    description: 'Organize paginas, componentes, servicos e hooks para reduzir acoplamento e facilitar evolucao.',
  },
  {
    title: 'JWT com experiencia suave',
    description: 'Persistencia em localStorage, rotas protegidas e interceptors deixam a autenticacao transparente.',
  },
  {
    title: 'Replies logo abaixo do tweet',
    description: 'A interface foi desenhada para respeitar o requisito do prototipo e manter o contexto da conversa visivel.',
  },
  {
    title: 'Explorar estatico',
    description: 'Esta pagina pode crescer depois para busca real, hashtags ou ranking de usuarios mais ativos.',
  },
]

function ExplorePage() {
  return (
    <section className="timeline-panel">
      <div className="section-header">
        <div>
          <h1 className="section-title">Explorar</h1>
          <p className="muted-text">Conteudo estatico para espelhar a tela do prototipo e abrir espaco para futuras evolucoes.</p>
        </div>
      </div>

      <div className="stack">
        {exploreItems.map((item) => (
          <article key={item.title} className="explore-card">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ExplorePage
