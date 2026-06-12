import { useCallback, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import TweetCard from '../components/TweetCard'
import UserAvatar from '../components/UserAvatar'
import { useAuth } from '../hooks/useAuth'
import { likeTweet, unlikeTweet } from '../services/likes'
import { createTweet, getTweetById, getUserTweets } from '../services/tweets'
import { followUser, getFollowers, getUserById, unfollowUser } from '../services/users'
import { getApiErrorMessage } from '../utils/format'
import { normalizeTweet } from '../utils/tweets'

function ProfilePage() {
  const { userId } = useParams()
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)
  const [tweets, setTweets] = useState([])
  const [connections, setConnections] = useState({ followers: [], following: [] })
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [activeProfileTab, setActiveProfileTab] = useState('tweets')

  const isOwnProfile = String(user?.id ?? '') === String(userId ?? '')
  const isFollowing = connections.following.some((item) => String(item.id) === String(userId))
  const normalizedProfile = profile?.data ?? profile?.user ?? profile?.profile ?? profile
  const profileName = normalizedProfile?.name ?? (isOwnProfile ? user?.name : '') ?? ''
  const profileUsername = normalizedProfile?.username ?? (isOwnProfile ? user?.username : '') ?? ''
  const profileHandle = profileUsername ? `@${profileUsername}` : '@usuario'
  const profileDescription = isOwnProfile
    ? 'Este e o seu espaco para compartilhar ideias, noticias e opinioes.'
    : 'Acompanhe publicacoes recentes deste usuario e suas interacoes.'

  const profileViewModel = {
    ...normalizedProfile,
    name: profileName || 'Usuario GrowTwitter',
    username: profileUsername || 'usuario',
  }

  const loadProfile = useCallback(async () => {
    try {
      setErrorMessage('')
      const [profileResponse, tweetsResponse, followersResponse] = await Promise.all([
        getUserById(userId),
        getUserTweets(userId),
        getFollowers(),
      ])

      const detailedTweets = await Promise.all(
        tweetsResponse.map(async (tweet) => {
          try {
            return normalizeTweet(await getTweetById(tweet.id))
          } catch {
            return normalizeTweet(tweet)
          }
        }),
      )

      setProfile(profileResponse)
      setTweets(detailedTweets.filter(Boolean))
      setConnections({
        followers: followersResponse.followers ?? [],
        following: followersResponse.following ?? [],
      })
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, 'Nao foi possivel carregar o perfil.'))
    } finally {
      setIsLoading(false)
    }
  }, [userId])

  useEffect(() => {
    setIsLoading(true)
    loadProfile()
  }, [loadProfile])

  const handleFollowToggle = async () => {
    try {
      if (isFollowing) {
        await unfollowUser(userId)
      } else {
        await followUser(userId)
      }
      await loadProfile()
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, 'Nao foi possivel atualizar o follow.'))
    }
  }

  const handleToggleLike = async (tweet) => {
    try {
      if (tweet.likedByMe) {
        await unlikeTweet(tweet.id)
      } else {
        await likeTweet(tweet.id)
      }
      await loadProfile()
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, 'Nao foi possivel atualizar o like.'))
    }
  }

  const handleCreateOwnTweet = async (content) => {
    try {
      await createTweet({ content })
      await loadProfile()
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, 'Nao foi possivel criar o tweet.'))
    }
  }

  const getFilteredTweets = () => {
    switch (activeProfileTab) {
      case 'tweets':
        return tweets
      case 'respostas':
        // Tweets que têm replyTo (respostas a outros tweets)
        return tweets.filter((tweet) => tweet.replyTo || tweet.inReplyTo)
      case 'media':
        // Tweets com mídia (images, videos)
        return tweets.filter((tweet) => tweet.images?.length > 0 || tweet.video)
      case 'curtidas':
        // Tweets que foram curtidos pelo usuário
        return tweets.filter((tweet) => tweet.likedByMe)
      default:
        return tweets
    }
  }

  const getEmptyStateMessage = () => {
    switch (activeProfileTab) {
      case 'respostas':
        return {
          title: 'Postou, recebeu respostas',
          description: 'As respostas que você receber irão aparecer aqui. Interaja com a comunidade!',
        }
      case 'media':
        return {
          title: 'Luzes, câmera... anexos!',
          description: 'Quando você postar tweets com fotos ou vídeos, eles aparecerão aqui.',
        }
      case 'curtidas':
        return {
          title: 'Sem curtidas ainda',
          description: 'Seus tweets curtidos aparecerão aqui para você revisitar depois.',
        }
      default:
        return {
          title: 'Ainda não fez nenhum growteet?',
          description: 'Quando você publicar tweets, eles aparecerão aqui. Clique em "Tweetar" para começar!',
        }
    }
  }

  return (
    <section className="timeline-panel">
      {isLoading ? <div className="loading-state">Carregando perfil...</div> : null}
      {errorMessage ? <div className="error-banner">{errorMessage}</div> : null}

      {profile ? (
        <>
          <div className="section-header section-header-profile">
            <div>
              <h1 className="section-title">
                {isOwnProfile ? 'Meu perfil' : 'Perfil'}
              </h1>
            </div>
          </div>

          <div className="profile-hero profile-prototype">
            <div className="profile-banner"></div>
            <div className="profile-avatar-section">
              <UserAvatar user={profileViewModel} large />
            </div>
            <div className="profile-info-section">
              <div className="profile-header-row">
                <div className="profile-copy">
                  <h2 className="profile-display-name">{profileViewModel.name}</h2>
                  <div className="profile-meta">
                    <span className="stat-pill"><strong>{tweets.length}</strong> tweets</span>
                    <span className="stat-pill"><strong>{connections.followers.length}</strong> seguidores</span>
                    <span className="stat-pill"><strong>{connections.following.length}</strong> seguindo</span>
                  </div>
                </div>
                {!isOwnProfile ? (
                  <button type="button" className="follow-button" onClick={handleFollowToggle}>
                    {isFollowing ? 'Seguindo' : 'Seguir'}
                  </button>
                ) : null}
              </div>
            </div>
          </div>

          <div className="tabs-container">
            <button
              type="button"
              className={`tab-button ${activeProfileTab === 'tweets' ? 'active' : ''}`}
              onClick={() => setActiveProfileTab('tweets')}
            >
              Tweets
            </button>
            <button
              type="button"
              className={`tab-button ${activeProfileTab === 'respostas' ? 'active' : ''}`}
              onClick={() => setActiveProfileTab('respostas')}
            >
              Respostas
            </button>
            <button
              type="button"
              className={`tab-button ${activeProfileTab === 'media' ? 'active' : ''}`}
              onClick={() => setActiveProfileTab('media')}
            >
              Mídia
            </button>
            <button
              type="button"
              className={`tab-button ${activeProfileTab === 'curtidas' ? 'active' : ''}`}
              onClick={() => setActiveProfileTab('curtidas')}
            >
              Curtidas
            </button>
          </div>

          {!getFilteredTweets().length ? (
            <div className="empty-state">
              <h3>{getEmptyStateMessage().title}</h3>
              <p>{getEmptyStateMessage().description}</p>
            </div>
          ) : null}

          <div className="stack">
            {getFilteredTweets().map((tweet) => (
              <TweetCard
                key={tweet.id}
                tweet={tweet}
                currentUserId={user?.id}
                onToggleLike={handleToggleLike}
                onRefresh={loadProfile}
              />
            ))}
          </div>
        </>
      ) : null}
    </section>
  )
}

export default ProfilePage
