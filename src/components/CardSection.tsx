import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'

// Inject spin keyframe once
if (typeof document !== 'undefined' && !document.getElementById('ym-spin-style')) {
  const s = document.createElement('style')
  s.id = 'ym-spin-style'
  s.textContent = '@keyframes spin { to { transform: rotate(360deg); } }'
  document.head.appendChild(s)
}

// ─── CONFIG ────────────────────────────────────────────────────────────────────
// Replace with your Google Cloud API key (restrict it to Drive API only)
const GOOGLE_API_KEY = 'AIzaSyDad_ladZprwVUhIfdWY-2vBoS5dUXauWY'

// ─── DATA ──────────────────────────────────────────────────────────────────────
const cardContents = [
  {
    title: 'Deity Darshan',
    description:
      'Experience the daily darshan of the deities at ISKCON Ghaziabad. Join us in worship and receive spiritual guidance.',
    images: ['/darshan6.jpeg', '/darshan5.jpeg', '/darshan3.jpeg'],
  },
  {
    title: 'Dham Yatras',
    description: 'Book your spiritual journeys...',
    yatras: [
      { name: 'Mayapur Dham',   img: '/mayapur.jpeg',   folderId: '1NAotIy7VnITtF6b77bKrQvWvsGXYDycm' },
      { name: 'Vrindavan Dham', img: '/dham.jpeg',       folderId: '1jMwqsF-hUUiYuvUmvg_PU3k7n5dE7oio' },
      { name: 'Jagannath Puri', img: '/puri.jpeg',       folderId: '1GgttYMfOGmyIYHswl80MBrACUb-a-LXd' },
      { name: 'Govardhan',      img: '/govardhan.jpeg',  folderId: '1HIlZg85_AXXXntc_bK3fXUtWHoXUZ_mG' },
      { name: 'Sri Nathdwar',   img: '/nathdwar.jpg',    folderId: '1MbkB_Cs8Ztnj0HQmm6G3nthqiLU5ZH6l' },
    ],
  },
  {
    title: 'Cultural Programs',
    description:
      'Join cultural events, kirtans, and workshops that celebrate devotion and art in service of the Lord.',
    programs: [
      { name: 'Aradhana', img: '/aradhana.jpeg' , link: 'https://www.youtube.com/watch?v=lIOiEfoY36Q'},
      { name: 'Udgaar',   img: '/udgaar.jpeg', link: 'https://www.youtube.com/watch?v=rZlj7EePCRc' },
      { name: 'Umang',    img: '/umang.jpeg', link: 'https://www.youtube.com/watch?v=x17Ok2hH9Jo' },
      { name: 'Viplava',  img: '/viplava.jpeg', link: 'https://www.youtube.com/watch?v=j2R_ZFy0tFc' },
    ],
  },
  {
    title: 'Serving the Lord',
    description:
      'Participate in seva activities and contribute to the temple community. Offer your time and skills for a higher purpose.',
    img: '/darshan3.jpeg',
  },
  {
    title: 'Sessions',
    description:
      'Attend educational and spiritual sessions designed to enhance knowledge, practice, and devotion.',
    sessions: [
      { name: 'DYS (Discover Yourself)', img: '/dys.jpeg' },
      { name: 'Bhagavad Gita',           img: '/session.jpeg' },
      { name: 'Srimad Bhagavatam',       img: '/bhagavatam.jpeg' },
    ],
  },
  {
    title: 'Vaishnavi Sang',
    description:
      'Join the Vaishnavi Sang community to connect, learn, and grow together in devotional service.',
    img: '/vaishnavi.webp',
  },
]

// ─── TYPES ────────────────────────────────────────────────────────────────────
interface DriveFile {
  id: string
  name: string
}

interface YatraModalProps {
  yatraName: string
  folderId: string
  onClose: () => void
}

// ─── DRIVE IMAGE URL helper ───────────────────────────────────────────────────
// Uses the thumbnail endpoint — works for any publicly shared file
const driveThumbUrl = (fileId: string, _size = 1200) =>
  `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media&key=${'AIzaSyDad_ladZprwVUhIfdWY-2vBoS5dUXauWY'}`
// ─── LIGHTBOX MODAL ───────────────────────────────────────────────────────────
function YatraModal({ yatraName, folderId, onClose }: YatraModalProps) {
  const [photos, setPhotos]           = useState<DriveFile[]>([])
  const [loading, setLoading]         = useState(true)
  const [error, setError]             = useState<string | null>(null)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  // Fetch image file list from the Drive folder
  useEffect(() => {
    const fetchPhotos = async () => {
      setLoading(true)
      setError(null)
      try {
        const query  = encodeURIComponent(`'${folderId}' in parents and mimeType contains 'image/' and trashed = false`)
        const fields = encodeURIComponent('files(id,name)')
        const url    = `https://www.googleapis.com/drive/v3/files?q=${query}&key=${GOOGLE_API_KEY}&fields=${fields}&pageSize=50`

        const res  = await fetch(url)
        if (!res.ok) throw new Error(`Drive API error: ${res.status}`)
        const data = await res.json()

        if (!data.files || data.files.length === 0) {
          setError('No photos found in this folder.')
        } else {
          setPhotos(data.files)
        }
      } catch (err) {
        setError('Could not load photos. Check your API key and folder permissions.')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchPhotos()
  }, [folderId])

  // Lock body scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  // Keyboard navigation
  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeIndex !== null) setActiveIndex(null)
        else onClose()
      }
      if (activeIndex !== null) {
        if (e.key === 'ArrowRight') setActiveIndex(i => Math.min((i ?? 0) + 1, photos.length - 1))
        if (e.key === 'ArrowLeft')  setActiveIndex(i => Math.max((i ?? 0) - 1, 0))
      }
    },
    [activeIndex, onClose, photos.length]
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleKey])

  // ── Render via Portal so no parent overflow/z-index can clip it ──
  return createPortal(
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        style={{ position: 'fixed', inset: 0, zIndex: 9998, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', backgroundColor: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => (activeIndex !== null ? setActiveIndex(null) : onClose())}
      >
        {/* Modal panel */}
        <motion.div
          style={{ position: 'relative', width: '100%', maxWidth: '64rem', maxHeight: '90vh', backgroundColor: '#1a1006', borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 25px 60px rgba(0,0,0,0.6)', border: '1px solid rgba(120,60,0,0.3)' }}
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 1.5rem', borderBottom: '1px solid rgba(120,60,0,0.3)', backgroundColor: '#120d04' }}>
            <h2 style={{ fontFamily: 'serif', fontSize: '1.5rem', color: '#fcd34d', fontWeight: 700, letterSpacing: '0.02em', margin: 0 }}>
              {yatraName} — Gallery
            </h2>
            <button
              onClick={onClose}
              style={{ color: '#fbbf24', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', lineHeight: 1, padding: '0.25rem 0.5rem' }}
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          {/* Body */}
          <div style={{ overflowY: 'auto', maxHeight: 'calc(90vh - 68px)', padding: '1.5rem' }}>

            {/* Loading */}
            {loading && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '5rem 0', gap: '1rem' }}>
                <div style={{ width: 48, height: 48, borderRadius: '50%', border: '4px solid #fbbf24', borderTopColor: 'transparent', animation: 'spin 0.8s linear infinite' }} />
                <p style={{ color: 'rgba(252,211,77,0.6)', fontSize: '0.875rem' }}>Loading photos from Drive…</p>
              </div>
            )}

            {/* Error */}
            {!loading && error && (
              <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                <p style={{ color: '#f87171' }}>{error}</p>
                <p style={{ color: 'rgba(252,211,77,0.4)', fontSize: '0.8rem', marginTop: '0.5rem' }}>
                  Make sure the folder is shared as "Anyone with the link can view".
                </p>
              </div>
            )}

            {/* Photo grid */}
            {!loading && !error && (
              <motion.div
                style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '0.75rem' }}
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
              >
                {photos.map((photo, i) => (
                  <motion.div
                    key={photo.id}
                    variants={{ hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1, transition: { duration: 0.35 } } }}
                    style={{ position: 'relative', aspectRatio: '1', borderRadius: '0.5rem', overflow: 'hidden', cursor: 'pointer', border: '1px solid rgba(120,60,0,0.3)' }}
                    whileHover={{ scale: 1.03 }}
                    onClick={() => setActiveIndex(i)}
                  >
                    <img
                      src={driveThumbUrl(photo.id, 400)}
                      alt={photo.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      loading="lazy"
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* ── Full-screen lightbox ── */}
        <AnimatePresence>
          {activeIndex !== null && (
            <motion.div
              style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.96)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveIndex(null)}
            >
              {/* Prev */}
              <button
                disabled={activeIndex === 0}
                style={{ position: 'absolute', left: '1rem', color: 'rgba(255,255,255,0.7)', background: 'none', border: 'none', fontSize: '3rem', cursor: 'pointer', zIndex: 10, userSelect: 'none', opacity: activeIndex === 0 ? 0.2 : 1 }}
                onClick={e => { e.stopPropagation(); setActiveIndex(i => Math.max((i ?? 0) - 1, 0)) }}
              >‹</button>

              {/* Image */}
              <motion.img
                key={activeIndex}
                src={driveThumbUrl(photos[activeIndex].id, 1600)}
                alt={photos[activeIndex].name}
                style={{ maxHeight: '90vh', maxWidth: '90vw', borderRadius: '0.75rem', objectFit: 'contain', boxShadow: '0 20px 60px rgba(0,0,0,0.8)' }}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={e => e.stopPropagation()}
              />

              {/* Next */}
              <button
                disabled={activeIndex === photos.length - 1}
                style={{ position: 'absolute', right: '1rem', color: 'rgba(255,255,255,0.7)', background: 'none', border: 'none', fontSize: '3rem', cursor: 'pointer', zIndex: 10, userSelect: 'none', opacity: activeIndex === photos.length - 1 ? 0.2 : 1 }}
                onClick={e => { e.stopPropagation(); setActiveIndex(i => Math.min((i ?? 0) + 1, photos.length - 1)) }}
              >›</button>

              {/* Counter */}
              <span style={{ position: 'absolute', bottom: '1.5rem', color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem' }}>
                {activeIndex + 1} / {photos.length}
              </span>

              {/* Close */}
              <button
                style={{ position: 'absolute', top: '1rem', right: '1rem', color: 'rgba(255,255,255,0.6)', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}
                onClick={() => setActiveIndex(null)}
              >✕</button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>,
    document.body
  )
}

// ─── ANIMATION VARIANTS ───────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}
const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: 'easeOut' as const } },
}
const gridContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}
const gridItem = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}
const carouselContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
}
const carouselItem = {
  hidden: { opacity: 0, x: 40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

// ─── MAIN EXPORT ─────────────────────────────────────────────────────────────
export default function CardSection({ cardIndex }: { cardIndex: number }) {
  const card = cardContents[cardIndex]

  // Modal state (only used in Dham Yatras)
  const [openYatra, setOpenYatra] = useState<{ name: string; folderId: string } | null>(null)

  // ── Deity Darshan ──────────────────────────────────────────────────────────
  if (card.title === 'Deity Darshan') {
    return (
      <section className="mt-12 bg-gold-50 rounded-xl p-8 shadow-md text-center">
        <motion.h3
          className="font-serif text-3xl text-navy-900 font-bold mb-6"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
        >
          {card.title}
        </motion.h3>

        <motion.div
          className="w-full overflow-x-auto flex gap-4 mb-6"
          variants={carouselContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.2 }}
        >
          {['/darshan1.jpeg', '/darshan2.jpeg', '/darshan5.jpeg', '/darshan6.jpeg'].map((img, i) => (
            <motion.img
              key={i}
              src={img}
              alt={`darshan-${i}`}
              className="h-64 rounded-lg shadow-md"
              variants={carouselItem}
            />
          ))}
        </motion.div>

        <motion.a
          href="https://chat.whatsapp.com/I8q1dHuTXDoFAgT5QM7brz"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
        >
          Join our Darshan group
        </motion.a>
      </section>
    )
  }

  // ── Dham Yatras ───────────────────────────────────────────────────────────
  if (card.title === 'Dham Yatras' && card.yatras) {
    return (
      <>
        <section className="mt-12 bg-gold-50 rounded-xl p-8 shadow-md">
          <motion.h3
            className="font-serif text-3xl text-navy-900 font-bold mb-8 text-center"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.5 }}
          >
            {card.title}
          </motion.h3>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-2 gap-6"
            variants={gridContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.1 }}
          >
            {card.yatras.map((yatra, i) => (
              <motion.div
                key={i}
                variants={gridItem}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition cursor-pointer group relative"
                onClick={() => setOpenYatra({ name: yatra.name, folderId: yatra.folderId })}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={yatra.img}
                    alt={yatra.name}
                    className="w-full h-40 object-cover group-hover:scale-105 transition duration-500"
                  />
                  {/* Hover overlay with "View Photos" cue */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition duration-300 flex items-center justify-center">
                    <span className="text-white font-semibold text-sm opacity-0 group-hover:opacity-100 transition duration-300 bg-black/50 px-3 py-1.5 rounded-full">
                      📷 View Photos
                    </span>
                  </div>
                </div>
                <div className="p-4 text-center">
                  <h4 className="font-semibold text-lg text-navy-900">{yatra.name}</h4>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Modal — rendered outside the card so it overlays the full page */}
        <AnimatePresence>
          {openYatra && (
            <YatraModal
              yatraName={openYatra.name}
              folderId={openYatra.folderId}
              onClose={() => setOpenYatra(null)}
            />
          )}
        </AnimatePresence>
      </>
    )
  }

  // ── Cultural Programs ──────────────────────────────────────────────────────
  if (card.title === 'Cultural Programs' && card.programs) {
    return (
      <section className="mt-12 bg-gold-50 rounded-xl p-8 shadow-md">
        <motion.h3
          className="font-serif text-3xl text-navy-900 font-bold mb-8 text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
        >
          {card.title}
        </motion.h3>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          variants={gridContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.1 }}
        >
          {card.programs.map((program, i) => (
            <motion.a
              key={i}
              href={program.link}
              variants={gridItem}
              className="relative rounded-lg overflow-hidden shadow-md group"
            >
              <img
                src={program.img}
                alt={program.name}
                className="w-full h-48 object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <h4 className="text-white text-lg font-semibold">{program.name}</h4>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </section>
    )
  }

  // ── Sessions ───────────────────────────────────────────────────────────────
  if (card.title === 'Sessions' && card.sessions) {
    return (
      <section className="mt-12 bg-gold-50 rounded-xl p-8 shadow-md">
        <motion.h3
          className="font-serif text-3xl text-navy-900 font-bold mb-8 text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.5 }}
        >
          {card.title}
        </motion.h3>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
          variants={gridContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.1 }}
        >
          {card.sessions.map((session, i) => (
            <motion.div
              key={i}
              variants={gridItem}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition group"
            >
              <img
                src={session.img}
                alt={session.name}
                className="w-full h-48 object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="p-4 text-center">
                <h4 className="font-semibold text-lg text-navy-900">{session.name}</h4>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    )
  }

  // ── Default (Serving the Lord / Vaishnavi Sang) ────────────────────────────
  return (
    <section className="mt-12 bg-gold-50 rounded-xl p-8 shadow-md">
      <div className="flex flex-col lg:flex-row items-center gap-8">
        <motion.img
          src={card.img}
          alt={card.title}
          className="w-full lg:w-1/3 h-64 object-cover rounded-lg shadow-sm"
          variants={fadeIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.3 }}
        />
        <motion.div
          className="lg:w-2/3"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.3 }}
        >
          <h3 className="font-serif text-3xl text-navy-900 font-bold mb-4">{card.title}</h3>
          <p className="text-gray-700 font-sans text-base leading-relaxed">{card.description}</p>
        </motion.div>
      </div>
    </section>
  )
}