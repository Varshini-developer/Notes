import {useNavigate} from 'react-router'
import './index.css'

const Navbar = () => {
  const navigate = useNavigate()
  const jwtToken = localStorage.getItem('jwt_token')

  const onClickLogout = () => {
    localStorage.removeItem('jwt_token')
    localStorage.removeItem('username')
    navigate('/login', {replace: true})
  }

  return (
    <nav className="navbar">
      <h1 className="navbar-title">🗒️ Note Keeper</h1>

      {jwtToken && (
        <button type="button" className="logout-button" onClick={onClickLogout}>
          Logout
        </button>
      )}
    </nav>
  )
}

export default Navbar
