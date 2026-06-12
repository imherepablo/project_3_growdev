import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useTweetModal } from '../hooks/useTweetModal'
import { createTweet } from '../services/tweets'
import { getApiErrorMessage } from '../utils/format'
import UserAvatar from './UserAvatar'

function TweetModal({ onTweetCreated }) {
  const { user } = useAuth()
  const { closeModal, isOpen } = useTweetModal()
  const [content, setContent] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  if (!isOpen) {
    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!content.trim()) {
      setError('O tweet nao pode estar vazio.')
      return
    }

    try {
      setError('')
      setIsLoading(true)
      await createTweet({ content })
      setContent('')
      closeModal()
      if (onTweetCreated) {
        onTweetCreated()
      }
    } catch (err) {
      setError(getApiErrorMessage(err, 'Nao foi possivel publicar o tweet.'))
    } finally {
      setIsLoading(false)
    }
  }

  const handleClose = () => {
    if (!isLoading) {
      setContent('')
      setError('')
      closeModal()
    }
  }

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <button type="button" className="modal-close" onClick={handleClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="modal-composer-header">
            <UserAvatar user={user} />
            <div className="modal-composer-input-wrapper">
              <textarea
                id="modal-tweet-input"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="O que está acontecendo?!"
                className="modal-composer-textarea text-sm"
                disabled={isLoading}
              />
            </div>
          </div>

          {error && <div className="error-banner">{error}</div>}

          <div className="modal-footer">
            <button type="submit" className="primary-button" disabled={isLoading || !content.trim()}>
              {isLoading ? 'Publicando...' : 'Tweetar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TweetModal
