import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function PrivateRoute({ children }) {
  const { isAuthenticated, token, loadingMe } = useSelector((s) => s.auth)

  // Wait for getMe() to finish before deciding
  if (token && loadingMe) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-2 border-secondary border-t-transparent rounded-full" />
      </div>
    )
  }

  return isAuthenticated || token ? children : <Navigate to="/auth/login" replace />
}
