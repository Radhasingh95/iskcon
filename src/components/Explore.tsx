import { useState, Suspense, lazy } from 'react'
import { motion } from 'framer-motion'

const cards = [
  { img: '/darshan.jpeg', tag: 'View Schedule', title: 'Deity Darshan' },
  { img: '/dham.jpeg', tag: 'Book Your Journey', title: 'Dham Yatras' },
  { img: '/aradhana.jpeg', tag: 'Join Us', title: 'Cultural Programs' },
  { img: '/darshan3.jpeg', tag: 'Participate', title: 'Serving the Lord' },
  { img: '/session.jpeg', tag: 'Learn & Grow', title: 'Sessions' },
  { img: '/vaishnavi.webp', tag: 'Learn & Grow', title: 'Vaishnavi Sang' },
]

const LazyCardSection = lazy(() => import('./CardSection'))

// --- Variants ---
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

const cardContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
}

const cardItem = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

function ExploreCard({
  img,
  tag,
  title,
  onClick,
}: {
  img: string
  tag: string
  title: string
  onClick: () => void
}) {
  return (
    // wrap button in motion.div so variants work with stagger
    <motion.div variants={cardItem}
    whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.25, ease: 'easeOut' } }}
      whileTap={{ scale: 0.97, transition: { duration: 0.15 } }}>
      <button
        onClick={onClick}
        className="group w-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300  border border-gray-100 text-left"
      >
        <div className="relative h-52 overflow-hidden">
          <img
            src={img}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="p-5">
          <p className="text-gold-600 font-sans font-semibold text-xs tracking-[0.15em] uppercase mb-2">
            {tag}
          </p>
          <h3 className="font-serif text-navy-900 font-semibold text-xl leading-tight group-hover:text-gold-600 transition-colors duration-300">
            {title}
          </h3>
        </div>
      </button>
    </motion.div>
  )
}

export default function Explore() {
  const [openCardIndex, setOpenCardIndex] = useState<number | null>(null)

  return (
    <section id="events" className="bg-white py-20 px-6 relative">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">

          <motion.p
            className="text-gold-600 font-sans font-semibold text-xs tracking-[0.3em] uppercase mb-3"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.5 }}
          >
            Crossing Republik Congregation 
          </motion.p>

          <motion.h2
            className="font-serif font-semibold text-navy-900 leading-tight mb-4"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.5 }}
          >
            Explore Us
          </motion.h2>

          <motion.p
            className="text-gray-500 font-sans font-light text-base max-w-md mx-auto"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.5 }}
          >
            Key services to support your devotional journey.
          </motion.p>

          <motion.div
            className="flex items-center justify-center gap-3 mt-5"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.5 }}
          >
            <div className="w-12 h-px bg-gold-500/50" />
            <span className="text-gold-500">✦</span>
            <div className="w-12 h-px bg-gold-500/50" />
          </motion.div>
        </div>

        {/* Cards Grid — staggered */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          
          variants={cardContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.1 }}
        >
          {cards.map((card, index) => (
            <ExploreCard
              key={card.title}
              img={card.img}
              tag={card.tag}
              title={card.title}
              onClick={() => setOpenCardIndex(index)}
            />
          ))}
        </motion.div>
      </div>

      {/* Fullscreen overlay */}
      {openCardIndex !== null && (
        <div className="fixed inset-0 z-50 bg-white/95 backdrop-blur-md overflow-y-auto p-6">
          <button
            onClick={() => setOpenCardIndex(null)}
            className="absolute top-5 right-5 text-4xl font-bold text-gray-700 hover:text-gray-900 transition"
            aria-label="Close Section"
          >
            &times;
          </button>
          <Suspense fallback={<div>Loading section...</div>}>
            <LazyCardSection cardIndex={openCardIndex} />
          </Suspense>
        </div>
      )}
    </section>
  )
}