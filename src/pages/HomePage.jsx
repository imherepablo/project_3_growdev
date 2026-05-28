import { useCallback, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import TweetCard from '../components/TweetCard'
import TweetComposer from '../components/TweetComposer'
import { useAuth } from '../hooks/useAuth'
import { likeTweet, unlikeTweet } from '../services/likes'
import { createTweet, getFeed, getTweetById } from '../services/tweets'
import { getApiErrorMessage } from '../utils/format'
import { normalizeTweet } from '../utils/tweets'

function HomePage() {
  const { user } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [tweets, setTweets] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  const focusComposer = useCallback(() => {
    const composerInput = document.getElementById('home-composer-input')

    if (composerInput) {
      composerInput.focus()
      composerInput.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [])

  const loadFeed = useCallback(async () => {
    try {
      setErrorMessage('')
      const response = await getFeed()
      const detailedTweets = await Promise.all(
        response.map(async (tweet) => {
          try {
            return normalizeTweet(await getTweetById(tweet.id))
          } catch {
            return normalizeTweet(tweet)
          }
        }),
      )
      setTweets(detailedTweets.filter(Boolean))
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, 'Nao foi possivel carregar o feed.'))
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    loadFeed()
  }, [loadFeed])

  useEffect(() => {
    const shouldFocusComposer = Boolean(location.state?.focusComposer)

    if (shouldFocusComposer) {
      focusComposer()
      navigate(location.pathname, { replace: true, state: {} })
    }
  }, [focusComposer, location.pathname, location.state, navigate])

  useEffect(() => {
    const handleFocusComposer = () => {
      focusComposer()
    }

    window.addEventListener('growtwitter:focus-composer', handleFocusComposer)
    return () => {
      window.removeEventListener('growtwitter:focus-composer', handleFocusComposer)
    }
  }, [focusComposer])

  const handleCreateTweet = async (content) => {
    try {
      setErrorMessage('')
      await createTweet({ content })
      await loadFeed()
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, 'Nao foi possivel publicar o tweet.'))
    }
  }

  const handleToggleLike = async (tweet) => {
    try {
      if (tweet.likedByMe) {
        await unlikeTweet(tweet.id)
      } else {
        await likeTweet(tweet.id)
      }
      await loadFeed()
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, 'Nao foi possivel atualizar o like.'))
    }
  }

  return (
    <section className="timeline-panel">
      <div className="section-header">
        <div>
          <h1 className="section-title">Página Inicial</h1>
          <p className="muted-text">Feed do usuário logado</p>
        </div>
        <div className="stat-pill">@{user?.username}</div>
      </div>

      <TweetComposer
        title="Novo tweet"
        placeholder="O que esta acontecendo?"
        buttonLabel="Tweetar"
        onSubmit={handleCreateTweet}
        textareaId="home-composer-input"
      />

      {errorMessage ? <div className="error-banner">{errorMessage}</div> : null}
      {isLoading ? <div className="loading-state">Carregando feed...</div> : null}
      {!isLoading && !tweets.length ? (
        <div className="empty-state">Seu feed esta vazio. Siga usuarios ou publique o primeiro tweet.</div>
      ) : null}

      <div className="stack">
        {tweets.map((tweet) => (
          <TweetCard
            key={tweet.id}
            tweet={tweet}
            currentUserId={user?.id}
            onToggleLike={handleToggleLike}
            onRefresh={loadFeed}
          />
        ))}
      </div>
    </section>
  )
}

export default HomePage
