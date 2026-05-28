import { useCallback, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import TweetCard from '../components/TweetCard'
import TweetComposer from '../components/TweetComposer'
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
              <p className="muted-text">{profileHandle}</p>
            </div>
          </div>

          <div className="profile-hero profile-prototype">
            <div className="profile-banner">
              <div className="profile-banner-content">
                <span className="profile-kicker">GrowTwitter</span>
                <strong>{isOwnProfile ? 'Seu perfil publico' : 'Perfil publico'}</strong>
              </div>
            </div>
            <div className="profile-user-row">
              <UserAvatar user={profileViewModel} large />
              <div className="profile-copy">
                <h2 className="profile-display-name">{profileViewModel.name}</h2>
                <p className="profile-username">{profileHandle}</p>
                <p className="profile-bio">{profileDescription}</p>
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

          {isOwnProfile ? (
            <TweetComposer
              title="Tweetar no seu perfil"
              placeholder="Compartilhe algo com seus seguidores"
              buttonLabel="Publicar"
              onSubmit={handleCreateOwnTweet}
            />
          ) : null}

          {!tweets.length ? <div className="empty-state">Este perfil ainda nao possui tweets publicados.</div> : null}

          <div className="stack">
            {tweets.map((tweet) => (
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
