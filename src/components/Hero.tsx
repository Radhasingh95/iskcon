// import React, { useState, useEffect } from 'react'

// type Btn = { label: string; url: string }

// type Slide = {
//   image: string
//   eyebrow: string
//   title: string
//   subtitle: string
//   btn: Btn | null
// }

// const slides: Slide[] = [
//   {
//     image: '/Deities.jpeg',
//     eyebrow: 'HARE KRISHNA',
//     title: 'Become Guardian of Temple',
//     subtitle: 'Become a pillar of support for the temple. Join us in building a magnificent home for the Lord and leave a spiritual legacy.',
//     btn: { label: 'Donate Now →', url: '#donate' },
//   },
//   {
//     image: '/Sri_Ram.jpeg',
//     eyebrow: 'HARE KRISHNA',
//     title: 'Celebrate Ram Navami with Us',
//     subtitle: 'Join ISKCON Ghaziabad in our mission of spreading joy, peace, and spiritual nourishment.',
//     btn: null,
//   },
//   {
//     image: '/Annadan.jpeg',
//     eyebrow: 'HARE KRISHNA',
//     title: 'Annadaan Mahadaan',
//     subtitle: 'Support our mission to provide pure, sanctified food to all. Your contribution brings joy and spiritual nourishment.',
//     btn: { label: 'Donate Now →', url: '#donate' },
//   },
//   {
//     image: '/Deities.jpeg',
//     eyebrow: 'HARE KRISHNA',
//     title: 'Sri Vigrah Seva',
//     subtitle: 'Experience the bliss of serving Sri Sri Radha Krishna through various Seva opportunities.',
//     btn: null,
//   },
// ]

// function SlideBtn({ btn }: { btn: Btn }) {
//   const linkTo = btn.url
//   const linkLabel = btn.label
//   const cls = "inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-900 font-sans font-bold px-10 py-4 rounded-full text-base transition-all duration-300 hover:-translate-y-1"
//   return React.createElement('a', { href: linkTo, className: cls }, linkLabel)
// }

// function DotBtn({ active, onClick }: { active: boolean; onClick: () => void }) {
//   const cls = active
//     ? 'bg-gold-500 w-6 h-2 rounded-full'
//     : 'bg-cream-100/40 w-2 h-2 rounded-full hover:bg-cream-100/70'
//   return (
//     <button onClick={onClick} className={'transition-all duration-300 ' + cls} />
//   )
// }

// export default function Hero() {
//   const [current, setCurrent] = useState(0)
//   const [prev, setPrev] = useState<number | null>(null)
//   const [sliding, setSliding] = useState(false)

//   const goTo = (index: number) => {
//     if (sliding || index === current) return
//     setSliding(true)
//     setPrev(current)
//     setCurrent(index)
//     setTimeout(() => {
//       setPrev(null)
//       setSliding(false)
//     }, 600)
//   }

//   useEffect(() => {
//     const timer = setInterval(() => {
//       const next = (current + 1) % slides.length
//       goTo(next)
//     }, 5000)
//     return () => clearInterval(timer)
//   }, [current, sliding])

//   return (
//     <section className="relative w-full h-screen overflow-hidden">

//       {/* Slides */}
//       {slides.map((s, i) => {
//         const isActive = i === current
//         const isPrev = i === prev

//         let translateClass = 'translate-x-full'
//         if (isActive) translateClass = sliding ? 'translate-x-full' : 'translate-x-0'
//         if (isPrev) translateClass = sliding ? '-translate-x-full' : 'translate-x-0'
//         if (!isActive && !isPrev) translateClass = 'translate-x-full'

//         const bgUrl = 'url(' + s.image + ')'

//         return (
//           <div
//             key={i}
//             className={'absolute inset-0 z-0 transition-transform duration-700 ease-in-out ' + translateClass}
//             style={{ backgroundImage: bgUrl, backgroundSize: 'cover', backgroundPosition: 'center' }}
//           />
//         )
//       })}

//       {/* Dark overlay */}
//       <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/40 via-black/50 to-black/70" />

//       {/* Content */}
//       <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6">
//         <div className="flex items-center gap-3 mb-6">
//           <span className="w-2 h-2 rounded-full bg-gold-500" />
//           <span className="text-cream-100 text-sm font-sans font-medium tracking-[0.25em] uppercase">
//             {slides[current].eyebrow}
//           </span>
//           <span className="w-2 h-2 rounded-full bg-gold-500" />
//         </div>

//         <h1
//           className="font-serif text-white font-semibold leading-tight mb-4 transition-all duration-500"
//           style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
//         >
//           {slides[current].title}
//         </h1>

//         <div className="flex items-center gap-3 my-4">
//           <div className="w-16 h-px bg-gold-500/60" />
//           <span className="text-gold-500 text-lg">✦</span>
//           <div className="w-16 h-px bg-gold-500/60" />
//         </div>

//         <p
//           className="text-cream-100/80 font-sans font-light leading-relaxed max-w-2xl mb-8"
//           style={{ fontSize: 'clamp(0.95rem, 2vw, 1.1rem)' }}
//         >
//           {slides[current].subtitle}
//         </p>

//         {slides[current].btn && <SlideBtn btn={slides[current].btn as Btn} />}
//       </div>

//       {/* Dot navigation */}
//       <div className="absolute bottom-10 left-0 right-0 z-20 flex items-center justify-center gap-3">
//         <div className="w-12 h-px bg-gold-500/50" />
//         {slides.map((_, i) => (
//           <DotBtn key={i} active={i === current} onClick={() => goTo(i)} />
//         ))}
//         <div className="w-12 h-px bg-gold-500/50" />
//       </div>

//     </section>
//   )
// }
























import React, { useState, useEffect } from 'react'

type Btn = { label: string; url: string }

type Slide = {
  image: string
  eyebrow: string
  title: string
  subtitle: string
  btn: Btn | null
}

const slides: Slide[] = [
  {
    image: '/Deities.jpeg',
    eyebrow: 'HARE KRISHNA',
    title: 'Become Guardian of Temple',
    subtitle: 'Become a pillar of support for the temple. Join us in building a magnificent home for the Lord and leave a spiritual legacy.',
    btn:null,
  },
  {
    image: '/Sri_Ram.jpeg',
    eyebrow: 'HARE KRISHNA',
    title: 'Celebrate Ram Navami with Us',
    subtitle: 'Join ISKCON Ghaziabad in our mission of spreading joy, peace, and spiritual nourishment.',
    btn: null,
  },
  {
    image: '/Annadan.jpeg',
    eyebrow: 'HARE KRISHNA',
    title: 'Annadaan Mahadaan',
    subtitle: 'Support our mission to provide pure, sanctified food to all. Your contribution brings joy and spiritual nourishment.',
    btn: null,
  },
  {
    image: '/Deities.jpeg',
    eyebrow: 'HARE KRISHNA',
    title: 'Sri Vigrah Seva',
    subtitle: 'Experience the bliss of serving Sri Sri Radha Krishna through various Seva opportunities.',
    btn: null,
  },
]

function SlideBtn({ btn }: { btn: Btn }) {
  return (
    <a>
      href={btn.url}
      className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-900 font-sans font-bold px-10 py-4 rounded-full text-base transition-all duration-300 hover:-translate-y-1"
    
      {btn.label}
    </a>
  )
}

function DotBtn({ active, onClick }: { active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={
        'transition-all duration-300 ' +
        (active
          ? 'bg-gold-500 w-6 h-2 rounded-full'
          : 'bg-cream-100/40 w-2 h-2 rounded-full hover:bg-cream-100/70')
      }
    />
  )
}

export default function Hero() {
  const [current, setCurrent] = useState(0)

  const goTo = (index: number) => {
    if (index === current) return
    setCurrent(index)
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden">

      {/* Slides — all stacked, only active one is visible */}
      {slides.map((s, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
          style={{
            backgroundImage: `url(${s.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: i === current ? 1 : 0,
            zIndex: i === current ? 1 : 0,
          }}
        />
      ))}

      {/* Dark overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/40 via-black/50 to-black/70" />

      {/* Content */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-2 h-2 rounded-full bg-gold-500" />
          <span className="text-cream-100 text-sm font-sans font-medium tracking-[0.25em] uppercase">
            {slides[current].eyebrow}
          </span>
          <span className="w-2 h-2 rounded-full bg-gold-500" />
        </div>

        <h1
          className="font-serif text-white font-semibold leading-tight mb-4 transition-all duration-500"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
        >
          {slides[current].title}
        </h1>

        <div className="flex items-center gap-3 my-4">
          <div className="w-16 h-px bg-gold-500/60" />
          <span className="text-gold-500 text-lg">✦</span>
          <div className="w-16 h-px bg-gold-500/60" />
        </div>

        <p
          className="text-cream-100/80 font-sans font-light leading-relaxed max-w-2xl mb-8"
          style={{ fontSize: 'clamp(0.95rem, 2vw, 1.1rem)' }}
        >
          {slides[current].subtitle}
        </p>

        {slides[current].btn && <SlideBtn btn={slides[current].btn as Btn} />}
      </div>

      {/* Dot navigation */}
      <div className="absolute bottom-10 left-0 right-0 z-20 flex items-center justify-center gap-3">
        <div className="w-12 h-px bg-gold-500/50" />
        {slides.map((_, i) => (
          <DotBtn key={i} active={i === current} onClick={() => goTo(i)} />
        ))}
        <div className="w-12 h-px bg-gold-500/50" />
      </div>

    </section>
  )
}