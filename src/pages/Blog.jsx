 import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RiSearchLine, RiTimeLine, RiCalendarLine } from 'react-icons/ri'
import { format } from 'date-fns'
import PageWrapper from '@/components/layout/PageWrapper'
import SectionHero from '@/components/ui/SectionHero'
import api from '@/utils/api'

export default function Blog() {
  const [search, setSearch] = useState('')
  const [activeTag, setActiveTag] = useState('all')
  const [visibleImages, setVisibleImages] = useState({})
  const imageRefs = useRef({})
  const [posts, setPosts] = useState([])

  const allTags = ['all', ...new Set(posts.flatMap((p) => p.tags))]

  const filtered = posts.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(search.toLowerCase())
    const matchTag = activeTag === 'all' || p.tags.includes(activeTag)
    return matchSearch && matchTag
  })

  // Intersection Observer for lazy loading images
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleImages((prev) => ({
              ...prev,
              [entry.target.dataset.id]: true,
            }))
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '50px' }
    )

    Object.values(imageRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [filtered])

  // Fetch blog posts asynchronously
  useEffect(() => {
    let mounted = true
    api.get('/blog')
      .then((res) => {
        if (!mounted) return
        setPosts(res.data?.data || [])
      })
      .catch(() => {})
    return () => { mounted = false }
  }, [])

  return (
    <PageWrapper>
      <SectionHero
        label="Thoughts & Insights"
        title={`Writing about <em class="italic text-secondary">the craft</em>`}
        subtitle="Deep dives into web development, architecture patterns, and the art of building great software."
      />

      <section className="section-padding">
        {/* Search */}
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="relative flex-1 max-w-md">
            <RiSearchLine className="absolute left-4 top-1/2 -translate-y-1/2 text-slate" size={16} />
            <input
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-glass border border-glass-border text-cream pl-10 pr-4 py-3 text-sm focus:border-primary outline-none transition-colors placeholder:text-slate/50"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                data-cursor
                className={`px-4 py-2 text-xs tracking-widest uppercase border transition-all duration-200 ${
                  activeTag === tag
                    ? 'border-primary bg-primary/20 text-cream'
                    : 'border-glass-border text-slate hover:border-primary hover:text-cream'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((post, i) => (
            <motion.article
              key={post.id}
              className="glass-card group overflow-hidden reveal"
              style={{ transitionDelay: `${i * 80}ms` }}
              whileHover={{ y: -5, borderColor: 'rgba(201,183,156,0.2)' }}
              transition={{ duration: 0.3 }}
            >
              {/* Cover with lazy loading */}
              <div
                ref={(el) => (imageRefs.current[post.id] = el)}
                data-id={post.id}
                className="aspect-video bg-gradient-to-br from-primary-deep to-primary/40 flex items-center justify-center font-display text-5xl text-white/10 group-hover:scale-105 transition-transform duration-500 overflow-hidden"
              >
                {visibleImages[post.id] ? (
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none'
                    }}
                  />
                ) : (
                  post.category[0]
                )}
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  {post.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
                <h2 className="font-display text-xl text-cream mb-2 group-hover:text-secondary transition-colors leading-snug">
                  {post.title}
                </h2>
                <p className="text-slate text-sm leading-relaxed mb-5 line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-slate">
                    <span className="flex items-center gap-1.5">
                      <RiTimeLine size={12} /> {post.readTime}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <RiCalendarLine size={12} />
                      {format(new Date(post.date), 'MMM d, yyyy')}
                    </span>
                  </div>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="text-xs tracking-widest uppercase text-secondary hover:gap-3 flex items-center gap-2 transition-all"
                  >
                    Read →
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-slate">No articles match your search.</div>
        )}
      </section>
    </PageWrapper>
  )
}
