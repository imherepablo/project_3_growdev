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

  const isOwnProfile = user?.id === userId
  const isFollowing = connections.following.some((item) => item.id === userId)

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
                {isOwnProfile ? 'Perfil (usuário logado)' : 'Perfil (outro usuário)'}
              </h1>
              <p className="muted-text">
                Perfil de @{profile.username}
              </p>
            </div>
          </div>

          <div className="profile-hero profile-prototype">
            <div className="profile-banner" />
            <div className="profile-user-row">
              <UserAvatar user={profile} large />
              <div className="profile-copy">
                <h2>{profile.name}</h2>
                <p>@{profile.username}</p>
                <div className="profile-meta">
                  <span className="stat-pill">{tweets.length} tweets</span>
                  <span className="stat-pill">{connections.followers.length} seguidores</span>
                  <span className="stat-pill">{connections.following.length} seguindo</span>
                </div>
              </div>
              {!isOwnProfile ? (
                <button type="button" className="follow-button" onClick={handleFollowToggle}>
                  {isFollowing ? 'Unfollow' : 'Follow'}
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
