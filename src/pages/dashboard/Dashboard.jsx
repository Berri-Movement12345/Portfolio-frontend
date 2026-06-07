import { useSelector, useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RiProjectorLine, RiDownloadLine, RiMailLine, RiLogoutBoxLine, RiUserLine } from 'react-icons/ri'
import { logout } from '@/store/slices/authSlice'
import { projects } from '@/data'

const navItems = [
  { icon: <RiProjectorLine />, label: 'Saved Projects' },
  { icon: <RiUserLine />, label: 'Profile' },
  { icon: <RiDownloadLine />, label: 'Resources' },
  { icon: <RiMailLine />, label: 'Inquiries' },
]

export default function Dashboard() {
  const { user } = useSelector((s) => s.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogout = () => {
    dispatch(logout())
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-dark flex">
      {/* Sidebar */}
      <aside className="w-64 bg-primary-deep border-r border-glass-border flex flex-col p-6 fixed h-full">
        <Link to="/" className="font-display text-xl text-cream mb-10">
          Mixzy<span className="text-secondary">.</span>
        </Link>
        <div className="mb-8">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-cream font-display text-lg mb-3">
            {user?.name?.[0] || 'U'}
          </div>
          <div className="text-cream text-sm font-medium">{user?.name || 'User'}</div>
          <div className="text-slate text-xs">{user?.email}</div>
        </div>
        <nav className="flex flex-col gap-1 flex-1">
          {navItems.map((item) => (
            <button
              key={item.label}
              className="flex items-center gap-3 px-4 py-3 text-slate text-sm hover:text-cream hover:bg-white/5 transition-all duration-200 text-left"
            >
              <span className="text-secondary">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 text-slate text-sm hover:text-red-400 transition-colors"
        >
          <RiLogoutBoxLine /> Logout
        </button>
      </aside>

      {/* Main */}
      <main className="ml-64 flex-1 p-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="font-display text-3xl text-cream mb-1">
            Welcome back<span className="text-secondary">,</span> {user?.name?.split(' ')[0] || 'there'}
          </h1>
          <p className="text-slate text-sm mb-10">Here's your dashboard overview.</p>

          {/* Quick stats */}
          <div className="grid grid-cols-4 gap-4 mb-10">
            {[
              { label: 'Saved Projects', value: '4' },
              { label: 'Inquiries Sent', value: '2' },
              { label: 'Resources', value: '8' },
              { label: 'Profile Views', value: '147' },
            ].map((s) => (
              <div key={s.label} className="glass-card p-5">
                <div className="font-display text-3xl text-secondary">{s.value}</div>
                <div className="text-slate text-xs mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Saved projects */}
          <h2 className="font-display text-xl text-cream mb-5">Saved Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.slice(0, 2).map((p) => (
              <div key={p.id} className="glass-card p-5 flex items-center gap-4">
                <div className={`w-14 h-14 bg-gradient-to-br ${p.gradient} flex items-center justify-center font-display text-xl text-white/20 flex-shrink-0`}>
                  {p.title[0]}
                </div>
                <div className="flex-1">
                  <h3 className="text-cream text-sm font-medium">{p.title}</h3>
                  <p className="text-slate text-xs mt-0.5 line-clamp-1">{p.description}</p>
                </div>
                <Link to={`/projects/${p.slug}`} className="text-secondary text-xs">View →</Link>
              </div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  )
}
