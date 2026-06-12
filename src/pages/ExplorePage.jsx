const exploreItems = [
  {
    category: 'Esportes',
    title: 'Assunto sobre esportes',
    tweets: '',
  },
  {
    category: 'Assunto do Momento em Brasil',
    title: 'Assunto do Momento',
    tweets: '1,1M growtweets',
  },
  {
    category: 'Música - Assunto do Momento',
    title: 'Assunto sobre Música',
    tweets: '1,1M growtweets',
  },
  {
    category: 'Política - Assunto do Momento',
    title: 'Assunto sobre Política',
    tweets: '1,1M growtweets',
  },
  {
    category: 'Cinema - Assunto do Momento',
    title: 'Assunto sobre Filmes e Cinema',
    tweets: '1,1M growtweets',
  },
  {
    category: 'Entretenimento - Assunto do Momento',
    title: 'Assunto sobre Entretenimento',
    tweets: '1,1M growtweets',
  },
  {
    category: 'Arte & Cultura - Assunto do Momento',
    title: 'Assunto sobre Arte & Cultura',
    tweets: '1,1M growtweets',
  },
  {
    category: 'Assunto do Momento em São Paulo',
    title: 'Assunto do Momento em São Paulo',
    tweets: '1,1M growtweets',
  },
  {
    category: 'Política - Assunto do Momento',
    title: 'Assunto sobre Política',
    tweets: '1,1M growtweets',
  },
  {
    category: 'Estrelas do Cinema - Assunto do Momento',
    title: 'Assunto sobre Estrelas do Cinema',
    tweets: '1,1M growtweets',
  },
]

function ExplorePage() {
  return (
    <section className="timeline-panel explore-panel">
      <div className="explore-tabs">
        <button type="button" className="explore-tab active">
          Para você
        </button>
      </div>

      <div className="explore-list">
        {exploreItems.map((item, index) => (
          <article key={`${item.category}-${item.title}-${index}`} className="explore-topic">
            <p>{item.category}</p>
            <h2>{item.title}</h2>
            {item.tweets ? <span>{item.tweets}</span> : null}
          </article>
        ))}
      </div>
    </section>
  )
}

export default ExplorePage
