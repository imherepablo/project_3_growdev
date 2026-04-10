import { getInitials } from '../utils/format'

function UserAvatar({ user, large = false }) {
  const className = large ? 'avatar large' : 'avatar'

  if (user?.imageUrl) {
    return <img className={className} src={user.imageUrl} alt={user.name} />
  }

  return <div className={`${className} avatar-placeholder`}>{getInitials(user?.name)}</div>
}

export default UserAvatar
