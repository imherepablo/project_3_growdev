import { useState } from 'react'

function TweetComposer({ title, placeholder, buttonLabel, onSubmit, compact = false, textareaId }) {
  const [content, setContent] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    const normalized = content.trim()

    if (!normalized) {
      return
    }

    await onSubmit(normalized)
    setContent('')
  }

  return (
    <form className="composer-card" onSubmit={handleSubmit}>
      {title ? <h3>{title}</h3> : null}
      <div className="field">
        <textarea
          id={textareaId}
          rows={compact ? 3 : 5}
          maxLength={300}
          placeholder={placeholder}
          value={content}
          onChange={(event) => setContent(event.target.value)}
        />
      </div>
      <div className="section-header">
        <span className="helper-text">{content.length}/300 caracteres</span>
        <button type="submit" className="primary-button" disabled={!content.trim()}>
          {buttonLabel}
        </button>
      </div>
    </form>
  )
}

export default TweetComposer
