import { useContext } from 'react'
import { TweetModalContext } from '../context/TweetModalContext'

export function useTweetModal() {
  const context = useContext(TweetModalContext)
  if (!context) {
    throw new Error('useTweetModal deve ser usado dentro de TweetModalProvider')
  }
  return context
}
