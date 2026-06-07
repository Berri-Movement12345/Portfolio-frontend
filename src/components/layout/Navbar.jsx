import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '@/store/slices/authSlice'
import { RiMenuLine, RiCloseLine, RiUserLine, RiLogoutBoxLine, RiShieldLine } from 'react-icons/ri'


const navItems = [
  { label: 'About', path: '/about' },
  { label: 'Work', path: '/projects' },
  { label: 'Skills', path: '/skills' },
  { label: 'Services', path: '/services' },
  { label: 'Experience', path: '/experience' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isAuthenticated, user } = useSelector((s) => s.auth)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setUserMenuOpen(false)
  }, [location])

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-[900] transition-all duration-500 ${scrolled
          ? 'bg-primary-deep/90 backdrop-blur-xl border-b border-glass-border py-4 px-6 md:px-16'
          : 'bg-transparent py-6 px-6 md:px-16'
          }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="font-display text-xl text-cream tracking-wide">
            <img src="/image/logo.png" alt="" className="h-6 w-auto ml-1" style={{height: '2.5rem'  }}/>
          </Link>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? 'text-cream after:w-full' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Show different buttons based on auth status */}
            {!isAuthenticated ? (
              <Link to="/contact" className="btn-primary hidden md:inline-flex">
                <span>Hire Me</span>
              </Link>
            ) : (
              <>
                {/* Admin Dashboard button - only visible to admins */}
                {user?.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="hidden md:inline-flex btn-primary items-center gap-2 bg-secondary/20 border border-secondary hover:bg-secondary/30"
                  >
                    <RiShieldLine size={16} />
                    <span>Admin</span>
                  </Link>
                )}

                {/* User menu */}
                <div className="relative hidden md:block">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="w-9 h-9 border border-glass-border flex items-center justify-center text-slate hover:border-secondary hover:text-secondary transition-all duration-300"
                    aria-label="User menu"
                    data-cursor
                  >
                    <RiUserLine size={16} />
                  </button>

                  {/* User dropdown menu */}
                  <AnimatePresence>
                    {userMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 mt-2 w-48 bg-primary-deep border border-glass-border rounded text-sm shadow-lg z-50"
                      >
                        <div className="px-4 py-3 border-b border-glass-border">
                          <p className="text-cream font-medium truncate">{user?.name}</p>
                          <p className="text-slate text-xs truncate">{user?.email}</p>
                          {user?.role === 'admin' && (
                            <p className="text-secondary text-xs mt-1 inline-block px-2 py-1 bg-secondary/10 rounded">
                              Admin
                            </p>
                          )}
                        </div>
                        {user?.role === 'admin' && (
                          <Link
                            to="/admin"
                            className="block px-4 py-2 text-slate hover:text-cream hover:bg-secondary/10 transition-colors"
                            onClick={() => setUserMenuOpen(false)}
                          >
                            <div className="flex items-center gap-2">
                              <RiShieldLine size={14} />
                              <span>Dashboard</span>
                            </div>
                          </Link>
                        )}
                        <button
                          onClick={() => {
                            dispatch(logout())
                            setUserMenuOpen(false)
                            navigate('/')
                          }}
                          className="w-full text-left px-4 py-2 text-slate hover:text-cream hover:bg-red-500/10 transition-colors flex items-center gap-2"
                        >
                          <RiLogoutBoxLine size={14} />
                          <span>Logout</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            )}

            <button
              className="lg:hidden w-9 h-9 border border-glass-border flex items-center justify-center text-slate hover:text-cream transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <RiCloseLine size={18} /> : <RiMenuLine size={18} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[800] bg-primary-deep/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 lg:hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {navItems.map((item, i) => (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <NavLink
                  to={item.path}
                  className="font-display text-3xl text-cream hover:text-secondary transition-colors"
                >
                  {item.label}
                </NavLink>
              </motion.div>
            ))}

            {!isAuthenticated ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <Link to="/contact" className="btn-primary mt-4">
                  <span>Hire Me</span>
                </Link>
              </motion.div>
            ) : (
              <motion.div
                className="flex flex-col items-center gap-4 mt-8 pt-8 border-t border-glass-border"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <div className="text-center">
                  <p className="text-cream font-medium">{user?.name}</p>
                  <p className="text-slate text-sm">{user?.email}</p>
                  {user?.role === 'admin' && (
                    <p className="text-secondary text-xs mt-2 inline-block px-2 py-1 bg-secondary/10 rounded">
                      Admin
                    </p>
                  )}
                </div>

                {user?.role === 'admin' && (
                  <Link to="/admin" className="btn-primary w-full flex items-center justify-center gap-2 bg-secondary/20 border border-secondary hover:bg-secondary/30">
                    <RiShieldLine size={16} />
                    <span>Admin Dashboard</span>
                  </Link>
                )}

                <button
                  onClick={() => {
                    dispatch(logout())
                    setMobileOpen(false)
                    navigate('/')
                  }}
                  className="w-full px-6 py-2 border border-red-500/30 text-red-400 hover:bg-red-500/10 rounded transition-colors flex items-center justify-center gap-2"
                >
                  <RiLogoutBoxLine size={16} />
                  <span>Logout</span>
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
