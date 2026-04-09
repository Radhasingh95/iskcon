import React, { useState, useEffect } from 'react'

const deityImages = [
  {
    src: '/darshan1.jpeg',
    caption: 'Divine Darshan',
    sub: 'Experience the mesmerizing beauty of the Lordships.',
  },
  {
    src: '/darshan8.jpeg',
    caption: 'Sacred Offerings',
    sub: 'Daily rituals performed with love and devotion.',
  },
  {
    src: '/darshan5.jpeg',
    caption: 'Festival Celebrations',
    sub: 'Join thousands in joyful Krishna consciousness.',
  },
]

function DeityCard({ img, active, next }: { img: typeof deityImages[0]; active: boolean; next: boolean }) {
  const src = img.src
  const caption = img.caption
  const sub = img.sub

  let transform = 'translate-x-full opacity-0'
  if (active) transform = 'translate-x-0 opacity-100'
  if (next) transform = '-translate-x-full opacity-0'

  return (
    <div className={'absolute inset-0 transition-all duration-700 ease-in-out ' + transform}>
      <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl">
        <img src={src} alt={caption} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <p className="text-white font-serif font-semibold text-xl mb-1">{caption}</p>
          <p className="text-white/70 font-sans text-sm font-light">{sub}</p>
        </div>
      </div>
    </div>
  )
}

export default function TempleHero() {
  const [current, setCurrent] = useState(0)
  const [prev, setPrev] = useState<number | null>(null)
  const [sliding, setSliding] = useState(false)

  const goTo = (index: number) => {
    if (sliding || index === current) return
    setSliding(true)
    setPrev(current)
    setCurrent(index)
    setTimeout(() => {
      setPrev(null)
      setSliding(false)
    }, 700)
  }

  useEffect(() => {
    const timer = setInterval(() => {
      const next = (current + 1) % deityImages.length
      goTo(next)
    }, 4000)
    return () => clearInterval(timer)
  }, [current, sliding])

  return (
    <section id="about" className="bg-amber-50 py-20 px-6 overflow-hidden" style={{ background: 'linear-gradient(135deg, #D8BFD8 0%, #D8BFD8 40%, #D8BFD8 100%)' }}>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Left — Text */}
        <div>
          <p className="text-navy-900/60 font-sans text-xs tracking-[0.3em] uppercase font-semibold mb-4">
            ISKCON Ghaziabad
          </p>
          <h2 className="font-serif font-bold text-fuchsia-950 leading-tight mb-6"
            style={{ fontSize: 'clamp(2.8rem, 5vw, 4.5rem)' }}>
            Sri Sri Radha<br />Madan Mohan<br />Mandir
          </h2>
          <div className="w-16 h-1 bg-navy-900/30 rounded-full mb-6" />
          <p className="text-navy-900/70 font-sans font-light text-base leading-relaxed mb-8 max-w-md">
            Experience divine grace through sacred rituals, spiritual guidance, and community devotion. Join us in celebrating Krishna consciousness.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#schedule"
              className="bg-navy-900 text-cream-100 font-sans font-semibold text-sm px-7 py-3 rounded-full hover:bg-navy-800 transition-all duration-300 hover:-translate-y-0.5">
              View Darshan Schedule
            </a>
            <a href="#donate"
              className="border-2 border-navy-900/40 text-navy-900 font-sans font-semibold text-sm px-7 py-3 rounded-full hover:bg-navy-900/10 transition-all duration-300">
              Donate Now
            </a>
          </div>
        </div>

        {/* Right — Image Card Carousel */}
        <div className="relative">
          {/* Decorative ring */}
          <div className="absolute -top-6 -right-6 w-64 h-64 rounded-full border-2 border-navy-900/10 z-0" />
          <div className="absolute -bottom-6 -left-6 w-40 h-40 rounded-full border-2 border-navy-900/10 z-0" />

          {/* Card */}
          <div className="relative max-w-[500px] h-[420px] rounded-3xl overflow-hidden z-10 shadow-2xl ">
            {deityImages.map((img, i) => (
              <DeityCard
                key={i}
                img={img}
                active={i === current}
                next={i === prev}
              />
            ))}
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-5">
            {deityImages.map((_, i) => {
              const dotCls = i === current
                ? 'bg-navy-900 w-6 h-2 rounded-full'
                : 'bg-navy-900/30 w-2 h-2 rounded-full'
              return (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={'transition-all duration-300 ' + dotCls}
                />
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}