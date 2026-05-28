import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import UserAvatar from './UserAvatar'

const trendingTopics = [
  { category: 'Esportes', title: 'Assunto sobre esportes', age: 'Há 45 min' },
  { category: 'Assunto do Momento em Brasil', title: 'Assunto do Momento', age: '' },
  { category: 'Música', title: 'Assunto sobre Música', age: 'Assunto do Momento' },
  { category: 'Cinema', title: 'Assunto sobre Filmes e Cinema', age: 'Assunto do Momento' },
]

function AppShell() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleTweetButtonClick = () => {
    if (location.pathname !== '/') {
      navigate('/', { state: { focusComposer: true } })
      return
    }

    window.dispatchEvent(new CustomEvent('growtwitter:focus-composer'))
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
              <span>⌂ Página Inicial</span>
            </NavLink>
            <NavLink
              to={`/profile/${user?.id}`}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              <span>◔ Perfil</span>
            </NavLink>
            <NavLink
              to="/explore"
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              <span># Explorar</span>
            </NavLink>
          </nav>

          <button type="button" className="tweet-button" onClick={handleTweetButtonClick}>
            Tweetar
          </button>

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
    </div>
  )
}

export default AppShell
