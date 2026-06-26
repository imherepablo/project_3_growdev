import { useState } from 'react'
import { Link } from 'react-router-dom'
import { createReply, deleteTweet } from '../services/tweets'
import { formatDate, getApiErrorMessage } from '../utils/format'
import { normalizeTweet } from '../utils/tweets'
import TweetComposer from './TweetComposer'
import UserAvatar from './UserAvatar'

function TweetReply({ reply }) {
  const author = reply.author ?? reply.user ?? {}

  return (
    <div className="reply-card">
      <div className="tweet-header-main">
        <UserAvatar user={author} />
        <div className="tweet-meta">
          <strong>{author.name ?? 'Usuario'}</strong>
          <p>@{author.username ?? 'desconhecido'} · {formatDate(reply.createdAt)}</p>
        </div>
      </div>
      <p className="tweet-content">{reply.content}</p>
    </div>
  )
}

function TweetCard({ tweet, currentUserId, onToggleLike, onRefresh }) {
  const normalizedTweet = normalizeTweet(tweet)
  const [isReplying, setIsReplying] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const author = normalizedTweet.author ?? {}
  const isOwner = String(currentUserId ?? '') === String(normalizedTweet.authorId ?? author.id ?? '')

  const handleReply = async (content) => {
    try {
      setErrorMessage('')
      await createReply({ content, replyTo: normalizedTweet.id })
      setIsReplying(false)
      await onRefresh?.()
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, 'Nao foi possivel responder ao tweet.'))
    }
  }

  const handleDelete = async () => {
    try {
      setIsDeleting(true)
      setErrorMessage('')
      await deleteTweet(normalizedTweet.id)
      await onRefresh?.()
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, 'Nao foi possivel excluir o tweet.'))
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <article className="tweet-card">
      <header className="tweet-header">
        <div className="tweet-header-main">
          <UserAvatar user={author} />
          <div className="tweet-meta">
            <Link to={`/profile/${author.id ?? normalizedTweet.authorId}`}>
              <strong>{author.name ?? 'Usuario'}</strong>
            </Link>
            <p>@{author.username ?? 'desconhecido'} · {formatDate(normalizedTweet.createdAt)}</p>
          </div>
        </div>
        <span className="stat-pill">{normalizedTweet.type === 'REPLY' ? 'Reply' : 'Tweet'}</span>
      </header>

      <p className="tweet-content">{normalizedTweet.content}</p>

      <div className="tweet-actions">
        <button
          type="button"
          className={`icon-button${normalizedTweet.likedByMe ? ' liked' : ''}`}
          onClick={() => onToggleLike?.(normalizedTweet)}
        >
          Curtir · {normalizedTweet.likesCount}
        </button>
        <button type="button" className="icon-button" onClick={() => setIsReplying((state) => !state)}>
          Responder · {normalizedTweet.replies.length}
        </button>
        {isOwner ? (
          <button type="button" className="icon-button" onClick={handleDelete} disabled={isDeleting}>
            Excluir
          </button>
        ) : null}
      </div>

      {errorMessage ? <div className="error-banner">{errorMessage}</div> : null}

      {isReplying ? (
        <TweetComposer
          compact
          title="Responder tweet"
          placeholder="Escreva sua resposta"
          buttonLabel="Publicar reply"
          onSubmit={handleReply}
        />
      ) : null}

      {normalizedTweet.replies.length ? (
        <div className="reply-list">
          {normalizedTweet.replies.map((reply) => (
            <TweetReply key={reply.id} reply={reply} />
          ))}
        </div>
      ) : null}
    </article>
  )
}

export default TweetCard
