import { createContext, useState } from 'react'

export const TweetModalContext = createContext()

export function TweetModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)

  const openModal = () => setIsOpen(true)
  const closeModal = () => setIsOpen(false)

  return (
    <TweetModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
    </TweetModalContext.Provider>
  )
}
