import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RiLinkedinLine, RiTwitterXLine, RiTiktokLine } from 'react-icons/ri'
import { developerInfo } from '@/data'

const links = {
  Navigation: [
    { label: 'About', path: '/about' },
    { label: 'Projects', path: '/projects' },
    { label: 'Skills', path: '/skills' },
    { label: 'Services', path: '/services' },
    { label: 'Experience', path: '/experience' },
  ],
  Work: [
    { label: 'Case Studies', path: '/projects' },
    // { label: 'Open Source', path: developerInfo.github },
    { label: 'Resume', path: developerInfo.resumeUrl },
    { label: 'Contact', path: '/contact' },
  ],
}

const socials = [
  // { icon: <RiGithubLine size={16} />, href: developerInfo.github, label: 'GitHub' },
  { icon: <RiLinkedinLine size={16} />, href: 'https://www.linkedin.com/in/godswill-maurice-895846363/', label: 'LinkedIn' },
  { icon: <RiTwitterXLine size={16} />, href: "https://x.com/godswillm23456", label: 'Twitter' },
  { icon: <RiTiktokLine size={16} />, href: 'https://www.tiktok.com/@greywebdeveloper_1', label: 'TikTok' },
]

export default function Footer() {
  return (
    <footer className="bg-primary-deep border-t border-glass-border">
      <div className="px-6 md:px-16 lg:px-24 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16">
          {/* Brand */}
          <div>
            <Link to="/" className="font-display text-xl text-cream mb-4 block">
              Mixzy<span className="text-secondary">.</span>
            </Link>
            <p className="text-slate text-sm leading-relaxed max-w-xs">
              Full Stack Developer crafting premium digital experiences. Based in Lagos, Nigeria, working globally.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 border border-glass-border flex items-center justify-center text-slate hover:border-secondary hover:text-secondary transition-all duration-300"
                  data-cursor
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <h4 className="text-secondary text-xs tracking-[0.2em] uppercase mb-6">{group}</h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.label}>
                    {item.path.startsWith('http') || item.path.endsWith('.pdf') ? (
                      <a
                        href={item.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate text-sm hover:text-cream transition-colors duration-300"
                        data-cursor
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        to={item.path}
                        className="text-slate text-sm hover:text-cream transition-colors duration-300"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-glass-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate text-xs flex flex-wrap items-center gap-x-1 gap-y-1">
            <span>© MIXZY 2026. All Rights Reserved.</span>
            <span className="opacity-40 mx-1">|</span>
            <span>
              View our{' '}
              <Link
                to="/legal"
                className="text-secondary hover:text-secondary-light underline underline-offset-2 decoration-secondary/40 hover:decoration-secondary transition-colors duration-300"
                data-cursor
              >
                Privacy Policy
              </Link>
            </span>
          </p>
          <p className="text-primary-light text-xs tracking-widest font-mono">
            React · Node.js · MongoDB · Tailwind
          </p>
        </div>
      </div>
    </footer>
  )
}
