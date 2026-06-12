import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useTweetModal } from '../hooks/useTweetModal'
import TweetModal from './TweetModal'
import UserAvatar from './UserAvatar'

const trendingTopics = [
  { category: 'Esportes', title: 'Assunto sobre esportes', age: 'Há 45 min' },
  { category: 'Assunto do Momento em Brasil', title: 'Assunto do Momento', age: '' },
  { category: 'Música', title: 'Assunto sobre Música', age: 'Assunto do Momento' },
  { category: 'Cinema', title: 'Assunto sobre Filmes e Cinema', age: 'Assunto do Momento' },
]

function HomeIcon() {
  return (
    <svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5.5 10.5V20h13v-9.5" />
      <path d="M9.5 20v-5.5h5V20" />
    </svg>
  )
}

function ExploreIcon() {
  return (
    <svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10 3 8 21" />
      <path d="M16 3l-2 18" />
      <path d="M4 9h17" />
      <path d="M3 15h17" />
    </svg>
  )
}

function ProfileIcon() {
  return (
    <svg className="nav-icon nav-icon-filled" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 11.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
      <path d="M4.5 20.5c0-4.1 3.2-7 7.5-7s7.5 2.9 7.5 7" />
    </svg>
  )
}

function AppShell() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const { openModal } = useTweetModal()
  const isProfileRoute = location.pathname.startsWith('/profile')

  const handleTweetButtonClick = () => {
    openModal()
  }

  return (
    <div className="page-shell">
      <div className="app-layout">
        <aside className="sidebar">
          <div>
            <div className="brand-mark brand-inline">
              <span className="brand-grow">grow</span>
              <span className="brand-tweet">tweet</span>
            </div>
          </div>

          <nav>
            <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              <HomeIcon />
              <span>Página Inicial</span>
            </NavLink>
            <NavLink
              to="/explore"
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              <ExploreIcon />
              <span>Explorar</span>
            </NavLink>
            <NavLink
              to={`/profile/${user?.id}`}
              className={() => `nav-link${isProfileRoute ? ' active' : ''}`}
            >
              <ProfileIcon />
              <span>Perfil</span>
            </NavLink>
          </nav>

          <button type="button" className="tweet-button" onClick={handleTweetButtonClick}>
            Tweetar
          </button>

          <div className="sidebar-footer">
            <div className="user-chip">
              <UserAvatar user={user} />
              <div>
                <strong>{user?.name}</strong>
                <div className="muted-text">@{user?.username}</div>
              </div>
            </div>

            <button type="button" className="logout-link" onClick={logout}>
              Sair
            </button>
          </div>
        </aside>

        <main>
          <Outlet />
        </main>

        <aside className="aside-panel">
          <h3>O que está acontecendo?</h3>
          <div className="trending-list">
            {trendingTopics.map((topic) => (
              <div key={topic.title} className="trend-item">
                <p>{topic.category}{topic.age ? ` · ${topic.age}` : ''}</p>
                <strong>{topic.title}</strong>
              </div>
            ))}
          </div>
          <button type="button" className="more-link">
            Mostrar mais
          </button>
        </aside>
      </div>

      <TweetModal />
    </div>
  )
}

export default AppShell
