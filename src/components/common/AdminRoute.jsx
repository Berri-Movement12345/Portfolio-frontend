import { Navigate, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useEffect } from 'react'

export default function AdminRoute({ children }) {
  const { isAuthenticated, user, token, loadingMe } = useSelector((s) => s.auth)
  const location = useLocation()

  useEffect(() => {
    if (user) {
      console.log(`[ADMIN ROUTE] User role: ${user.role}, Email: ${user.email}`)
    }
  }, [user])

  // Wait for getMe() to finish before deciding
  if (token && loadingMe) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin h-12 w-12 border-3 border-secondary border-t-transparent rounded-full" />
          <p className="text-slate text-sm">Verifying admin access...</p>
        </div>
      </div>
    )
  }

  // Not authenticated at all
  if (!isAuthenticated || !token) {
    console.log('[ADMIN ROUTE] ❌ Not authenticated, redirecting to admin login')
    return <Navigate to="/admin/login" state={{ from: location }} replace />
  }

  // Authenticated but not admin
  if (user?.role !== 'admin') {
    console.log(`[ADMIN ROUTE] ❌ Access denied for user: ${user?.email} (role: ${user?.role})`)
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center px-6">
        <div className="glass-card p-10 max-w-md text-center">
          <div className="text-6xl mb-4">🔒</div>
          <h1 className="font-display text-3xl text-cream mb-4">Access Denied</h1>
          <p className="text-slate mb-6">
            You don't have permission to access the admin dashboard. 
            Only authorized administrators can view this page.
          </p>
          <button
            onClick={() => window.location.href = '/'}
            className="btn-primary"
          >
            Return to Homepage
          </button>
        </div>
      </div>
    )
  }

  console.log(`[ADMIN ROUTE] ✅ Admin access granted for: ${user.email}`)
  return children
}
