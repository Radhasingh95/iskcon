import React from 'react'

export default function TopBar() {
  return (
    <div className="bg-purple-400 border-b border-gold-500/30 px-6 py-4 flex flex-col items-center gap-2">
      <div className="w-14 h-14 rounded-full border-2 border-purple-800 overflow-hidden flex-shrink-0">
        <img
          src="/download (1).jpeg"
          alt="Srila Prabhupada"
          className="w-full h-full object-cover object-top"
        />
      </div>
      <div className="text-center">
        <p className="border-purple-800 font-sans font-semibold text-sm tracking-wide leading-tight">
          HDG A.C. Bhaktivedanta Swami Prabhupāda
        </p>
        <p className="border-purple-800 font-sans font-light text-xs tracking-wide leading-tight mt-0.5">
          Founder-Ācārya · International Society for Krishna Consciousness (ISKCON)
        </p>
      </div>
    </div>
  )
}