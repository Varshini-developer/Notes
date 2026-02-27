import {Navigate} from 'react-router'

const ProtectedRoute = ({children}) => {
  const jwtToken = localStorage.getItem('jwt_token')

  if (jwtToken === null) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute
