import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import {
  RiDashboardLine, RiUserLine, RiCalendarLine, RiMailLine,
  RiProjectorLine, RiSettingsLine, RiLogoutBoxLine, RiCheckLine,
  RiCloseLine, RiShieldLine, RiShieldUserLine, RiGlobalLine,
  RiArrowRightUpLine, RiUserAddLine, RiSearchLine, RiDownloadLine,
  RiReplyLine, RiCheckDoubleLine, RiMailCheckLine,
} from 'react-icons/ri'
import { logout } from '@/store/slices/authSlice'
import api from '@/utils/api'
import toast from 'react-hot-toast'

// Helper to resolve dynamic asset URLs
const getFullUrl = (path) => {
  if (!path) return ''
  if (path.startsWith('http')) return path
  const base = import.meta.env.VITE_API_URL || 'http://localhost:5000'
  const root = base.replace(/\/api$/, '')
  return `${root}${path}`
}

const navItems = [
  { icon: <RiDashboardLine />, label: 'Overview', id: 'overview' },
  { icon: <RiCalendarLine />, label: 'Bookings', id: 'bookings' },
  { icon: <RiUserLine />, label: 'Users', id: 'users' },
  { icon: <RiMailLine />, label: 'Messages', id: 'messages' },
  { icon: <RiProjectorLine />, label: 'Projects', id: 'projects' },
  { icon: <RiSettingsLine />, label: 'Settings', id: 'settings' },
]

// ────────────────────────────────────────────────────────────────────────
// ─ 1. OVERVIEW PANEL
// ────────────────────────────────────────────────────────────────────────
function Overview({ stats, usersCount, bookingsCount, recentBookings, recentUsers, setActivePanel }) {
  const analyticsData = [
    { label: 'Total Bookings', value: bookingsCount, change: 'Active requests', color: 'text-secondary' },
    { label: 'Registered Users', value: usersCount, change: 'Authenticated logins', color: 'text-blue-400' },
    { label: 'Page Views', value: stats?.pageViews ?? '—', change: 'Total traffic', color: 'text-green-400' },
    { label: 'Unread Messages', value: stats?.unreadMessages ?? '0', change: 'Pending replies', color: 'text-amber-400' },
  ]

  return (
    <div>
      <div className="mb-8">
        <h2 className="font-display text-3xl text-cream mb-1">Console Overview</h2>
        <p className="text-slate text-sm">Real-time portfolio metrics and user activities.</p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {analyticsData.map((d, i) => (
          <motion.div
            key={d.label}
            className="glass-card p-6 relative overflow-hidden"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/[0.01] rounded-full blur-xl pointer-events-none" />
            <div className="text-slate text-xs uppercase tracking-widest mb-3">{d.label}</div>
            <div className={`font-display text-4xl font-light mb-2 ${d.color}`}>{d.value}</div>
            <div className="text-slate/60 text-xs flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              {d.change}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Bookings */}
        <div className="glass-card p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-display text-lg text-cream">Recent Booking Inquiries</h3>
            <button
              onClick={() => setActivePanel('bookings')}
              className="text-xs text-secondary flex items-center gap-1 hover:underline"
            >
              View All <RiArrowRightUpLine />
            </button>
          </div>

          <div className="space-y-4">
            {recentBookings.length === 0 ? (
              <div className="text-slate text-xs py-8 text-center bg-white/[0.01] rounded-lg border border-glass-border">
                No recent bookings logged.
              </div>
            ) : (
              recentBookings.slice(0, 3).map((b, i) => (
                <div key={b._id || i} className="flex items-center justify-between p-4 bg-white/[0.02] border border-glass-border rounded-xl">
                  <div>
                    <div className="text-cream text-sm font-medium">{b.name}</div>
                    <div className="text-slate text-xs mt-0.5">{b.companyName || 'Personal'} • {b.websiteType}</div>
                  </div>
                  <span className="text-slate text-xs font-mono">{new Date(b.createdAt).toLocaleDateString()}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Registrations */}
        <div className="glass-card p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-display text-lg text-cream">Recent Access Registrations</h3>
            <button
              onClick={() => setActivePanel('users')}
              className="text-xs text-secondary flex items-center gap-1 hover:underline"
            >
              View All <RiArrowRightUpLine />
            </button>
          </div>

          <div className="space-y-4">
            {recentUsers.length === 0 ? (
              <div className="text-slate text-xs py-8 text-center bg-white/[0.01] rounded-lg border border-glass-border">
                No users registered.
              </div>
            ) : (
              recentUsers.slice(0, 3).map((u, i) => (
                <div key={u._id || i} className="flex items-center gap-3 p-3 bg-white/[0.01] border border-glass-border rounded-xl">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center text-secondary font-display font-medium">
                    {u.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-cream text-sm truncate font-medium">{u.name}</div>
                    <div className="text-slate text-xs truncate">{u.email}</div>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                    u.role === 'admin' ? 'bg-secondary/10 text-secondary border border-secondary/20' : 'bg-white/5 text-slate'
                  }`}>
                    {u.role}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// ────────────────────────────────────────────────────────────────────────
// ─ 2. BOOKINGS PANEL
// ────────────────────────────────────────────────────────────────────────
function BookingsPanel({ bookings, loading, onRefresh, onStatusUpdate, onDelete }) {
  const [search, setSearch] = useState('')
  const [selectedLogo, setSelectedLogo] = useState(null)

  const filtered = bookings.filter((b) => {
    const s = search.toLowerCase()
    return (
      b.name?.toLowerCase().includes(s) ||
      b.companyName?.toLowerCase().includes(s) ||
      b.websiteType?.toLowerCase().includes(s) ||
      b.userEmail?.toLowerCase().includes(s)
    )
  })

  // Format budget to always show ₦ prefix if it doesn't already
  const formatBudget = (budget) => {
    if (!budget) return 'Not specified'
    if (budget.includes('₦') || budget.includes('NGN')) return budget
    return `₦${budget}`
  }

  // Build WhatsApp URL from phone number
  const getWhatsAppUrl = (phone) => {
    if (!phone) return null
    // Strip all non-digit chars, then prepend country code if missing
    const digits = phone.replace(/\D/g, '')
    return `https://wa.me/${digits}`
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="font-display text-3xl text-cream mb-1">Booking Requests</h2>
          <p className="text-slate text-sm">Review incoming development and discovery booking queries.</p>
        </div>
        <div className="relative">
          <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 text-slate" size={16} />
          <input
            type="text"
            placeholder="Search inquiries..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-64 bg-white/[0.04] border border-glass-border text-cream pl-9 pr-4 py-2.5 text-sm focus:border-secondary outline-none transition-colors rounded-xl"
          />
        </div>
      </div>

      {loading ? (
        <div className="py-20 flex justify-center">
          <svg className="animate-spin h-8 w-8 text-secondary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass-card text-center py-16">
          <p className="text-slate text-sm">No booking requests found matching your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((b) => (
            <motion.div
              key={b._id}
              className="glass-card p-6 border border-glass-border hover:border-secondary/20 transition-all duration-300 relative group flex flex-col justify-between"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4 pb-4 border-b border-glass-border">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-secondary font-mono">
                      {b.websiteType}
                    </span>
                    <h3 className="font-display text-lg text-cream mt-0.5">{b.name}</h3>
                    <p className="text-slate text-xs font-semibold">{b.companyName || 'Individual Request'}</p>
                    <p className="text-slate/75 text-[11px] mt-1.5 italic">Project: <span className="text-secondary font-sans not-italic font-semibold">{b.projectName || 'N/A'}</span></p>
                  </div>
                  
                  {/* Logo — click to enlarge, download available */}
                  {b.logoUrl ? (
                    <div 
                      className="w-14 h-14 bg-white/5 border border-glass-border rounded-lg overflow-hidden flex items-center justify-center cursor-zoom-in hover:border-secondary transition-all"
                      onClick={() => setSelectedLogo(getFullUrl(b.logoUrl))}
                      title="Click to view & download logo"
                    >
                      <img 
                        src={getFullUrl(b.logoUrl)} 
                        alt="Company Logo" 
                        loading="lazy"
                        className="max-w-full max-h-full object-contain p-1"
                        onError={(e) => {
                          e.target.style.display = 'none'
                          e.target.parentNode.innerHTML = '<span class="text-[9px] text-slate">Broken Logo</span>'
                        }}
                      />
                    </div>
                  ) : (
                    <div className="w-14 h-14 bg-white/[0.02] border border-dashed border-glass-border rounded-lg flex items-center justify-center text-[10px] text-slate/50">
                      No Logo
                    </div>
                  )}
                </div>

                <div className="space-y-2.5 mb-6 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                  <div className="col-span-2">
                    <span className="text-[9px] uppercase tracking-wider text-slate/60 block">Contact Email</span>
                    <p className="text-cream font-medium">{b.userEmail}</p>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-slate/60 block">Phone Number</span>
                    <p className="text-cream font-medium">{b.phoneNumber || 'Not provided'}</p>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-slate/60 block">Office Address</span>
                    <p className="text-cream font-medium truncate" title={b.address}>{b.address}</p>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-slate/60 block">Project Budget</span>
                    <p className="text-secondary font-bold font-mono">{formatBudget(b.budget)}</p>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-slate/60 block">Target Deadline</span>
                    <p className="text-cream font-medium">{b.deadline || 'Not specified'}</p>
                  </div>
                  <div className="col-span-2 mt-1">
                    <span className="text-[9px] uppercase tracking-wider text-slate/60 block">Project Description</span>
                    <p className="text-slate text-xs leading-relaxed bg-white/[0.02] p-2.5 border border-glass-border rounded-lg max-h-[80px] overflow-y-auto whitespace-pre-wrap scrollbar-none">
                      {b.projectDescription || 'No description provided.'}
                    </p>
                  </div>
                  {b.additionalNotes && (
                    <div className="col-span-2 mt-1">
                      <span className="text-[9px] uppercase tracking-wider text-slate/60 block">Additional Notes</span>
                      <p className="text-slate text-xs leading-relaxed bg-white/[0.02] p-2.5 border border-glass-border rounded-lg max-h-[60px] overflow-y-auto whitespace-pre-wrap scrollbar-none">
                        {b.additionalNotes}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-glass-border/40 mt-auto">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-slate/50">
                    {new Date(b.createdAt).toLocaleDateString()}
                  </span>
                  <span className={`text-[9px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded ${
                    b.status === 'Completed'
                      ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                      : b.status === 'In Progress'
                      ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                      : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  }`}>
                    {b.status || 'Pending'}
                  </span>
                </div>
                
                <div className="flex items-center gap-2 flex-wrap">
                  <select
                    value={b.status || 'Pending'}
                    onChange={(e) => onStatusUpdate(b._id, e.target.value)}
                    className="bg-white/[0.04] border border-glass-border text-cream text-[11px] px-2 py-1 rounded outline-none cursor-pointer focus:border-secondary transition-colors"
                  >
                    <option value="Pending" className="bg-dark text-amber-400">Pending</option>
                    <option value="In Progress" className="bg-dark text-blue-400">In Progress</option>
                    <option value="Completed" className="bg-dark text-green-400">Completed</option>
                  </select>

                  {/* Email reply */}
                  <a 
                    href={`mailto:${b.userEmail}`} 
                    className="text-xs text-secondary hover:underline flex items-center gap-1"
                    title="Reply via Email"
                  >
                    Email <RiArrowRightUpLine size={12} />
                  </a>

                  {/* WhatsApp reply */}
                  {b.phoneNumber && getWhatsAppUrl(b.phoneNumber) && (
                    <a
                      href={getWhatsAppUrl(b.phoneNumber)}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-green-400 hover:underline flex items-center gap-1"
                      title="Reply via WhatsApp"
                    >
                      WhatsApp <RiArrowRightUpLine size={12} />
                    </a>
                  )}

                  {/* Delete booking */}
                  <button
                    onClick={() => onDelete(b._id)}
                    className="text-xs text-red-400 hover:text-red-300 hover:underline"
                    title="Delete this booking request"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Full Logo Modal with download */}
      <AnimatePresence>
        {selectedLogo && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <motion.div
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedLogo(null)}
            />
            <motion.div
              className="relative z-10 max-w-2xl max-h-[80vh] p-3 bg-dark border border-glass-border rounded-2xl overflow-hidden flex flex-col"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
            >
              <button 
                onClick={() => setSelectedLogo(null)}
                className="absolute top-4 right-4 text-slate hover:text-cream bg-black/50 p-2 rounded-full transition"
              >
                <RiCloseLine size={20} />
              </button>
              <img 
                src={selectedLogo} 
                alt="Logo Enlarged" 
                loading="lazy"
                className="max-w-full max-h-[70vh] object-contain rounded-lg"
              />
              <div className="mt-3 text-center">
                <a 
                  href={selectedLogo} 
                  download="company-logo"
                  className="text-xs text-secondary hover:underline flex items-center justify-center gap-1.5"
                >
                  <RiDownloadLine /> Download Logo
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}


// ────────────────────────────────────────────────────────────────────────
// ─ 3. USERS PANEL
// ────────────────────────────────────────────────────────────────────────
function UsersPanel({ users, loading, onRoleToggle, onDelete }) {
  const [search, setSearch] = useState('')

  const filtered = users.filter((u) => {
    const s = search.toLowerCase()
    return u.name?.toLowerCase().includes(s) || u.email?.toLowerCase().includes(s)
  })

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="font-display text-3xl text-cream mb-1">User Registers</h2>
          <p className="text-slate text-sm">Overview of registered accounts, login access, and user authorities.</p>
        </div>
        <div className="relative">
          <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 text-slate" size={16} />
          <input
            type="text"
            placeholder="Search accounts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-64 bg-white/[0.04] border border-glass-border text-cream pl-9 pr-4 py-2.5 text-sm focus:border-secondary outline-none transition-colors rounded-xl"
          />
        </div>
      </div>

      {loading ? (
        <div className="py-20 flex justify-center">
          <svg className="animate-spin h-8 w-8 text-secondary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </div>
      ) : (
        <div className="glass-card overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-glass-border/40 text-left">
                <th className="p-4 text-xs font-semibold tracking-wider text-slate uppercase">Full Name</th>
                <th className="p-4 text-xs font-semibold tracking-wider text-slate uppercase">Email Address</th>
                <th className="p-4 text-xs font-semibold tracking-wider text-slate uppercase">Access Role</th>
                <th className="p-4 text-xs font-semibold tracking-wider text-slate uppercase">Registered On</th>
                <th className="p-4 text-xs font-semibold tracking-wider text-slate uppercase">Last Active</th>
                <th className="p-4 text-xs font-semibold tracking-wider text-slate uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u._id} className="border-b border-glass-border/20 hover:bg-white/[0.01] transition-all">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center font-display text-xs text-secondary">
                        {u.name[0]}
                      </div>
                      <span className="text-cream text-sm font-medium">{u.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-slate text-sm font-mono">{u.email}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full ${
                      u.role === 'admin'
                        ? 'bg-secondary/10 text-secondary border border-secondary/20'
                        : 'bg-white/5 text-slate'
                    }`}>
                      {u.role === 'admin' && <RiShieldUserLine size={10} />}
                      {u.role}
                    </span>
                  </td>
                  <td className="p-4 text-slate text-xs font-mono">
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-4 text-slate text-xs font-mono">
                    {u.lastLogin ? new Date(u.lastLogin).toLocaleString() : 'Never logged in'}
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex gap-3 justify-end">
                      <button
                        onClick={() => onRoleToggle(u._id)}
                        className="text-xs text-secondary hover:text-secondary-light hover:underline flex items-center gap-1"
                        title="Toggle Admin/User status"
                      >
                        Change Role
                      </button>
                      <button
                        onClick={() => onDelete(u._id)}
                        className="text-xs text-red-400 hover:text-red-300 hover:underline"
                        title="Permanently remove account"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

// ────────────────────────────────────────────────────────────────────────
// ─ 4. MESSAGES PANEL
// ────────────────────────────────────────────────────────────────────────
function ReplyModal({ message, replyText, setReplyText, submitting, onClose, onSubmit }) {
  if (!message) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card w-full max-w-lg p-6 border border-glass-border shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-display text-xl text-cream">Reply to {message.firstName}</h3>
            <p className="text-slate text-xs mt-1 font-mono">{message.email}</p>
          </div>
          <button onClick={onClose} className="text-slate hover:text-cream p-1" aria-label="Close">
            <RiCloseLine size={20} />
          </button>
        </div>

        <div className="mb-4 p-3 bg-white/[0.02] border border-glass-border/40 rounded-lg">
          <div className="text-secondary text-xs font-semibold mb-1">{message.subject}</div>
          <p className="text-slate/70 text-xs leading-relaxed line-clamp-4">{message.message}</p>
        </div>

        <label className="block text-slate text-xs uppercase tracking-wider mb-2">Your reply</label>
        <textarea
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          rows={5}
          placeholder="Type your reply — it will be emailed to the customer and saved to their profile."
          className="w-full bg-white/[0.03] border border-glass-border rounded-lg px-4 py-3 text-cream text-sm placeholder:text-slate/40 focus:outline-none focus:border-secondary/40 resize-none"
          disabled={submitting}
        />

        <div className="flex justify-end gap-3 mt-5">
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="px-4 py-2 text-xs text-slate hover:text-cream border border-glass-border rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onSubmit}
            disabled={submitting || !replyText.trim()}
            className="px-4 py-2 text-xs bg-secondary/20 text-secondary border border-secondary/30 rounded-lg hover:bg-secondary/30 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {submitting ? (
              <>
                <svg className="animate-spin h-3.5 w-3.5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Sending…
              </>
            ) : (
              <>
                <RiReplyLine size={14} /> Send reply
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  )
}

function MessagesPanel({ messages, loading, onMarkRead, onReply }) {
  const [replyTarget, setReplyTarget] = useState(null)
  const [replyText, setReplyText] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [markingId, setMarkingId] = useState(null)

  const statusColors = {
    unread: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    read: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    replied: 'bg-green-500/10 text-green-400 border-green-500/20',
  }

  const openReply = (message, e) => {
    e.stopPropagation()
    setReplyTarget(message)
    setReplyText('')
  }

  const closeReply = () => {
    if (submitting) return
    setReplyTarget(null)
    setReplyText('')
  }

  const handleSubmitReply = async () => {
    if (!replyTarget || !replyText.trim()) return
    setSubmitting(true)
    try {
      await onReply(replyTarget._id, replyText.trim())
      closeReply()
    } finally {
      setSubmitting(false)
    }
  }

  const handleMarkRead = async (message, e) => {
    e.stopPropagation()
    if (message.status !== 'unread') return
    setMarkingId(message._id)
    try {
      await onMarkRead(message._id)
    } finally {
      setMarkingId(null)
    }
  }

  const handleCardClick = async (message) => {
    if (message.status === 'unread') {
      await onMarkRead(message._id)
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="font-display text-3xl text-cream mb-1">Contact Messages</h2>
        <p className="text-slate text-sm">Inquiries submitted via the public contact form. Click a message to mark it read.</p>
      </div>

      <AnimatePresence>
        {replyTarget && (
          <ReplyModal
            message={replyTarget}
            replyText={replyText}
            setReplyText={setReplyText}
            submitting={submitting}
            onClose={closeReply}
            onSubmit={handleSubmitReply}
          />
        )}
      </AnimatePresence>

      {loading ? (
        <div className="py-20 flex justify-center">
          <svg className="animate-spin h-8 w-8 text-secondary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        </div>
      ) : messages.length === 0 ? (
        <div className="glass-card text-center py-16">
          <p className="text-slate text-sm">No contact messages yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((m) => {
            const isRead = m.status !== 'unread'
            return (
              <div
                key={m._id}
                role="button"
                tabIndex={0}
                onClick={() => handleCardClick(m)}
                onKeyDown={(e) => e.key === 'Enter' && handleCardClick(m)}
                className={`glass-card p-5 border transition-all cursor-pointer ${
                  isRead
                    ? 'border-glass-border/50 opacity-75 hover:opacity-90'
                    : 'border-amber-500/20 hover:border-secondary/30'
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <div className={`font-medium ${isRead ? 'text-slate' : 'text-cream'}`}>
                      {m.firstName} {m.lastName}
                      {m.user && (
                        <span className="ml-2 text-[9px] uppercase tracking-wider text-secondary/70 border border-secondary/20 px-1.5 py-0.5 rounded">
                          Linked user
                        </span>
                      )}
                    </div>
                    <div className="text-slate text-xs font-mono">{m.email}</div>
                  </div>
                  <span className={`text-[9px] uppercase tracking-wider px-2 py-0.5 rounded border ${statusColors[m.status] || statusColors.unread}`}>
                    {m.status}
                  </span>
                </div>
                <div className="text-secondary text-xs font-semibold mb-1">{m.subject}</div>
                <p className="text-slate text-xs leading-relaxed line-clamp-3">{m.message}</p>

                {m.replies?.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {m.replies.map((r, idx) => (
                      <div key={r._id || idx} className="p-3 bg-green-500/5 border border-green-500/10 rounded-lg">
                        <div className="flex items-center gap-2 text-[10px] text-green-400/80 mb-1">
                          <RiMailCheckLine size={12} />
                          Reply {r.emailSent ? '· emailed' : '· saved only'}
                          <span className="text-slate/40">· {new Date(r.sentAt).toLocaleString()}</span>
                        </div>
                        <p className="text-slate/80 text-xs leading-relaxed whitespace-pre-wrap">{r.text}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-glass-border/30">
                  <span className="text-slate/50 text-[10px] font-mono">{new Date(m.createdAt).toLocaleString()}</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => handleMarkRead(m, e)}
                      disabled={isRead || markingId === m._id}
                      title={isRead ? 'Already read' : 'Mark as read'}
                      className={`text-xs flex items-center gap-1 px-2.5 py-1.5 rounded-lg border transition-all ${
                        isRead
                          ? 'text-blue-400/60 border-blue-500/10 bg-blue-500/5 cursor-default'
                          : 'text-amber-400 border-amber-500/20 hover:bg-amber-500/10'
                      }`}
                    >
                      {markingId === m._id ? (
                        <svg className="animate-spin h-3 w-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                      ) : (
                        <RiCheckDoubleLine size={14} />
                      )}
                      {isRead ? 'Read' : 'Mark read'}
                    </button>
                    <button
                      type="button"
                      onClick={(e) => openReply(m, e)}
                      className="text-xs text-secondary hover:text-cream flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-secondary/20 hover:bg-secondary/10 transition-all"
                    >
                      <RiReplyLine size={14} /> Reply
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

// ────────────────────────────────────────────────────────────────────────
// ─ 5. PROJECTS PANEL
// ────────────────────────────────────────────────────────────────────────
function ProjectsPanel({ projects, loading }) {
  return (
    <div>
      <div className="mb-8">
        <h2 className="font-display text-3xl text-cream mb-1">Portfolio Projects</h2>
        <p className="text-slate text-sm">{projects.length} project{projects.length !== 1 ? 's' : ''} in your portfolio database.</p>
      </div>
      {loading ? (
        <div className="py-20 flex justify-center">
          <svg className="animate-spin h-8 w-8 text-secondary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        </div>
      ) : projects.length === 0 ? (
        <div className="glass-card text-center py-16">
          <p className="text-slate text-sm">No projects in database yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((p) => (
            <div key={p._id} className="glass-card p-5 border border-glass-border hover:border-secondary/20 transition-all">
              <div className="flex items-start gap-4">
                {p.image && (
                  <img src={p.image} alt={p.title} className="w-16 h-12 object-cover rounded border border-glass-border flex-shrink-0" />
                )}
                <div className="min-w-0">
                  <div className="text-cream font-medium truncate">{p.title}</div>
                  <div className="text-slate text-xs mt-0.5">{p.category} {p.featured ? '· ⭐ Featured' : ''}</div>
                  <p className="text-slate/70 text-xs mt-2 line-clamp-2">{p.description}</p>
                </div>
              </div>
              <div className="flex gap-3 mt-3 pt-3 border-t border-glass-border/30">
                {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" className="text-xs text-secondary hover:underline">Live Site ↗</a>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// Legacy static placeholder panel
function StaticPanel({ title, description }) {
  return (
    <div className="glass-card p-10 text-center py-24">
      <h3 className="font-display text-xl text-cream mb-2">{title}</h3>
      <p className="text-slate text-sm">{description}</p>
    </div>
  )
}

// ────────────────────────────────────────────────────────────────────────
// ─ MAIN ADMIN DASHBOARD
// ────────────────────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const [activePanel, setActivePanel] = useState('overview')
  const [bookings, setBookings] = useState([])
  const [users, setUsers] = useState([])
  const [messages, setMessages] = useState([])
  const [projects, setProjects] = useState([])
  const [stats, setStats] = useState(null)
  
  const [bookingsLoading, setBookingsLoading] = useState(true)
  const [usersLoading, setUsersLoading] = useState(true)
  const [messagesLoading, setMessagesLoading] = useState(true)
  const [projectsLoading, setProjectsLoading] = useState(true)
  
  const dispatch = useDispatch()
  const navigate = useNavigate()
  
  const { user } = useSelector((s) => s.auth)

  const handleLogout = () => {
    dispatch(logout())
    toast.success('Logged out successfully.')
    navigate('/')
  }

  // Fetch Dashboard Stats & Content
  const fetchStats = async () => {
    try {
      const { data } = await api.get('/analytics/stats')
      if (data?.success) setStats(data.data)
    } catch (err) {
      console.error('Stats loading failed', err)
    }
  }

  const fetchBookings = async () => {
    setBookingsLoading(true)
    try {
      const { data } = await api.get('/booking')
      if (data?.success) setBookings(data.data)
    } catch (err) {
      toast.error('Failed to load bookings.')
    } finally {
      setBookingsLoading(false)
    }
  }

  const fetchUsers = async () => {
    setUsersLoading(true)
    try {
      const { data } = await api.get('/users')
      if (data?.success) setUsers(data.data)
    } catch (err) {
      toast.error('Failed to fetch user list.')
    } finally {
      setUsersLoading(false)
    }
  }

  const fetchMessages = async () => {
    setMessagesLoading(true)
    try {
      const { data } = await api.get('/contact')
      if (data?.success) setMessages(data.data || [])
    } catch (err) {
      console.error('Failed to load messages', err)
    } finally {
      setMessagesLoading(false)
    }
  }

  const fetchProjects = async () => {
    setProjectsLoading(true)
    try {
      const { data } = await api.get('/projects')
      setProjects(data?.projects || data?.data || [])
    } catch (err) {
      console.error('Failed to load projects', err)
    } finally {
      setProjectsLoading(false)
    }
  }

  useEffect(() => {
    fetchStats()
    fetchBookings()
    fetchUsers()
    fetchMessages()
    fetchProjects()

    // Real-time synchronization polling every 30 seconds (prevents blink/flicker)
    const interval = setInterval(() => {
      fetchBookings()
      fetchStats()
      fetchMessages()
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  // Action Controllers
  const handleRoleToggle = async (id) => {
    try {
      toast.loading('Toggling user role...')
      const { data } = await api.patch(`/users/${id}/role`)
      toast.dismiss()
      if (data?.success) {
        toast.success(`Role updated successfully to ${data.data.role}!`)
        fetchUsers()
      }
    } catch (err) {
      toast.dismiss()
      toast.error(err.response?.data?.message || 'Failed to toggle user role.')
    }
  }

  const handleUserDelete = async (id) => {
    if (id === user?._id) {
      return toast.error('You cannot delete your own active administrator account.')
    }
    if (!window.confirm('Are you absolutely sure you want to permanently delete this user account?')) return
    
    try {
      toast.loading('Deleting account...')
      const { data } = await api.delete(`/users/${id}`)
      toast.dismiss()
      if (data?.success) {
        toast.success('User deleted successfully.')
        fetchUsers()
      }
    } catch (err) {
      toast.dismiss()
      toast.error('Failed to delete user account.')
    }
  }

  const handleBookingStatusUpdate = async (id, newStatus) => {
    try {
      toast.loading('Updating booking status...')
      const { data } = await api.put(`/booking/${id}/status`, { status: newStatus })
      toast.dismiss()
      if (data?.success) {
        toast.success(`Booking status updated to ${newStatus}!`)
        fetchBookings()
      }
    } catch (err) {
      toast.dismiss()
      toast.error(err.response?.data?.message || 'Failed to update status.')
    }
  }

  const handleBookingDelete = async (id) => {
    if (!window.confirm('Are you sure you want to permanently delete this booking request? This action cannot be undone.')) return
    try {
      toast.loading('Deleting booking...')
      const { data } = await api.delete(`/booking/${id}`)
      toast.dismiss()
      if (data?.success) {
        toast.success('Booking deleted successfully.')
        setBookings((prev) => prev.filter((b) => b._id !== id))
      }
    } catch (err) {
      toast.dismiss()
      toast.error(err.response?.data?.message || 'Failed to delete booking.')
    }
  }

  const handleMarkMessageRead = async (id) => {
    const existing = messages.find((m) => m._id === id)
    if (!existing || existing.status !== 'unread') return

    try {
      const { data } = await api.patch(`/contact/${id}/status`, { status: 'read' })
      if (data?.success) {
        setMessages((prev) => prev.map((m) => (m._id === id ? { ...m, status: 'read' } : m)))
        fetchStats()
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to mark message as read.')
    }
  }

  const handleMessageReply = async (id, reply) => {
    try {
      const { data } = await api.post(`/contact/${id}/reply`, { reply })
      if (data?.success) {
        toast.success(data.message || 'Reply sent successfully.')
        setMessages((prev) => prev.map((m) => (m._id === id ? data.data : m)))
        fetchStats()
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send reply.')
      throw err
    }
  }

  const unreadMessageCount = messages.filter((m) => m.status === 'unread').length

  const renderPanel = () => {
    switch (activePanel) {
      case 'bookings':
        return <BookingsPanel bookings={bookings} loading={bookingsLoading} onRefresh={fetchBookings} onStatusUpdate={handleBookingStatusUpdate} onDelete={handleBookingDelete} />
      case 'users':
        return <UsersPanel users={users} loading={usersLoading} onRoleToggle={handleRoleToggle} onDelete={handleUserDelete} />
      case 'messages':
        return (
          <MessagesPanel
            messages={messages}
            loading={messagesLoading}
            onMarkRead={handleMarkMessageRead}
            onReply={handleMessageReply}
          />
        )
      case 'projects':
        return <ProjectsPanel projects={projects} loading={projectsLoading} />
      case 'settings':
        return <StaticPanel title="System settings" description="Console variables, SMTP servers, and system credentials." />
      default:
        return (
          <Overview
            stats={stats}
            usersCount={users.length}
            bookingsCount={bookings.length}
            recentBookings={bookings}
            recentUsers={users}
            setActivePanel={setActivePanel}
          />
        )
    }
  }

  return (
    <div className="min-h-screen bg-dark flex flex-col md:flex-row">
      {/* Sidebar navigation */}
      <aside className="w-full md:w-64 bg-dark border-b md:border-b-0 md:border-r border-glass-border flex flex-col md:fixed md:h-full z-40">
        <div className="p-6 border-b border-glass-border flex items-center justify-between">
          <div>
            <Link to="/" className="font-display text-xl text-cream hover:text-secondary transition-colors">
              Mixzy<span className="text-secondary">.</span>Console
            </Link>
            <div className="text-slate text-[10px] uppercase tracking-widest mt-1">Administrator Hub</div>
          </div>
          <div className="md:hidden">
            <button onClick={handleLogout} className="text-slate hover:text-red-400 p-1" title="Log out">
              <RiLogoutBoxLine size={20} />
            </button>
          </div>
        </div>

        <nav className="p-4 space-y-1 overflow-y-auto flex-1 flex md:flex-col gap-1 md:gap-0 select-none scrollbar-none">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePanel(item.id)}
              className={`flex items-center gap-3 px-4 py-3 text-sm rounded-lg transition-all duration-200 text-left w-full ${
                activePanel === item.id
                  ? 'bg-secondary/10 text-secondary border border-secondary/20 shadow shadow-secondary/5 font-medium'
                  : 'text-slate hover:text-cream hover:bg-white/[0.02]'
              }`}
            >
              <span>{item.icon}</span>
              <span className="whitespace-nowrap flex-1">{item.label}</span>
              {item.id === 'messages' && unreadMessageCount > 0 && (
                <span className="min-w-[1.25rem] h-5 px-1.5 flex items-center justify-center text-[10px] font-semibold rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  {unreadMessageCount}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="hidden md:block p-4 border-t border-glass-border">
          <div className="flex items-center gap-3 p-2 bg-white/[0.02] border border-glass-border/30 rounded-xl mb-3">
            <div className="w-8 h-8 rounded-lg bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary font-display font-medium text-xs">
              {user?.name?.[0] || 'A'}
            </div>
            <div className="min-w-0">
              <div className="text-cream text-xs font-semibold truncate">{user?.name || 'Administrator'}</div>
              <div className="text-slate text-[10px] truncate">{user?.email || 'admin@domain.com'}</div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-slate text-xs hover:text-red-400 transition-colors border border-dashed border-glass-border/40 rounded-lg hover:border-red-400/40"
          >
            <RiLogoutBoxLine size={14} /> Close Terminal Session
          </button>
        </div>
      </aside>

      {/* Main Panel content */}
      <main className="flex-1 p-6 sm:p-10 md:ml-64 min-w-0">
        <motion.div
          key={activePanel}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {renderPanel()}
        </motion.div>
      </main>
    </div>
  )
}
