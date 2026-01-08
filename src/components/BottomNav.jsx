import { FiHome, FiPlus, FiLogOut } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'

export default function BottomNav({ onAdd, onLogout }) {
  const navigate = useNavigate()
  return (
    <nav className="bottom-nav">
      <button className="nav-btn" onClick={() => navigate('/')}>
        <FiHome />
        <span>Tasks</span>
      </button>
      <button className="nav-btn primary" onClick={onAdd}>
        <FiPlus />
        <span>New</span>
      </button>
      <button className="nav-btn" onClick={onLogout}>
        <FiLogOut />
        <span>Logout</span>
      </button>
    </nav>
  )
}


