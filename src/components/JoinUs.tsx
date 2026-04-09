import React, { useState } from 'react'

const faqs = [
  {
    q: 'Why should I join?',
    a: 'Connect with a vibrant community of devotees, access exclusive spiritual content, and deepen your devotional practice.',
  },
  {
    q: 'Why choose ISKCON Ghaziabad?',
    a: 'ISKCON Ghaziabad is one of the most active temples in North India, offering a wide range of spiritual programs, festivals, and seva opportunities.',
  },
  {
    q: 'What benefits will I get?',
    a: 'Daily deity darshan photos, event updates, festival invitations, and spiritual wisdom delivered directly to your inbox.',
  },
]

function FAQ({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div id="contact" className="border-b border-gray-200 py-4">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-left gap-4"
      >
        <span className="font-sans font-medium text-gray-900 text-base">{q}</span>
        <span className="text-gray-400 text-xl flex-shrink-0">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <p className="mt-3 text-gray-500 font-sans font-light text-sm leading-relaxed">{a}</p>
      )}
    </div>
  )
}

export default function DevoteeCorner() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    reason: '',
  })

  const [loading, setLoading] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setLoading(true)

  try {
    await fetch(
      "https://script.google.com/macros/s/AKfycbxX_InEVH1-A6DRqnUGhrKUQU5rSmsOPH9PNWnseMjxOZop0PLvWjn_4y5dnlVjzhA/exec",
      {
        method: "POST",
        mode: "no-cors", // ensures CORS won't block
        body: JSON.stringify(form),
      }
    )

    // just reset the form — we won't get any response
    alert("Submitted 🙏")
    setForm({ name: "", phone: "", address: "", reason: "" })
  } catch (error) {
    console.error(error)
    alert("Something went wrong")
  }

  setLoading(false)
}

  return (
    <>
      {/* Wavy top border */}
      <svg
        viewBox="0 0 1440 60"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="w-full block -mb-px"
        style={{ background: 'white' }}
      >
        <path
          d="M0,30 C200,60 400,0 600,30 C800,60 1000,0 1200,30 C1320,50 1380,40 1440,30 L1440,60 L0,60 Z"
          fill="#fff8f2"
        />
        <path
          d="M0,30 C200,60 400,0 600,30 C800,60 1000,0 1200,30 C1320,50 1380,40 1440,30"
          fill="none"
          stroke="#800020"
          strokeWidth="2.5"
        />
      </svg>

      <section style={{ background: '#fff8f2' }} className="py-20 px-6">
        <div className="max-w-6xl mx-auto">

          {/* Header */}
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-4 mb-3">
              <div className="w-10 h-px bg-amber-500" />
              <span className="text-xs font-semibold tracking-[0.25em] uppercase text-amber-600 font-sans">
                Join Our Community
              </span>
              <div className="w-10 h-px bg-amber-500" />
            </div>
            <h2
              className="font-serif font-bold text-amber-500 leading-tight"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)' }}
            >
              Devotee Corner
            </h2>
            <p className="mt-4 text-gray-600 font-sans font-light text-base max-w-xl mx-auto leading-relaxed">
              Create an account to connect with devotees, access exclusive spiritual content, and receive daily deity darshan.
            </p>
          </div>

          {/* Two-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

            {/* Left — Form */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 font-sans">
                    Name
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">👤</span>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                      className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-lg text-sm font-sans text-gray-800 placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 font-sans">
                    Phone Number
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">📞</span>
                    <input
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="10-digit number"
                      required
                      className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-lg text-sm font-sans text-gray-800 placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition"
                    />
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 font-sans">
                    Address
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-3.5 text-gray-400 text-sm">📍</span>
                    <textarea
                      name="address"
                      value={form.address}
                      onChange={handleChange}
                      placeholder="Your address"
                      rows={3}
                      required
                      className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-lg text-sm font-sans text-gray-800 placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition resize-none"
                    />
                  </div>
                </div>

                {/* Why join */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 font-sans">
                    Why do you want to join?
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-3.5 text-gray-400 text-sm">🙏</span>
                    <textarea
                      name="reason"
                      value={form.reason}
                      onChange={handleChange}
                      placeholder="Share your spiritual journey or motivation..."
                      rows={4}
                      required
                      className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-lg text-sm font-sans text-gray-800 placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition resize-none"
                    />
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-amber-500 hover:bg-amber-400 text-white font-sans font-semibold text-base py-4 rounded-lg transition-all duration-300 hover:-translate-y-0.5 mt-2 disabled:opacity-50"
                >
                  {loading ? "Submitting..." : "Send us your message"}
                </button>

              </form>
            </div>

            {/* Right — Info + FAQ */}
            <div className="space-y-8 lg:pt-4">
              <div>
                <h3 className="font-serif font-bold text-gray-900 text-3xl leading-snug mb-4">
                  Find Inner Peace &<br />Spiritual Growth
                </h3>
                <p className="text-gray-500 font-sans font-light text-base leading-relaxed">
                  Join the ISKCON Ghaziabad community to receive daily darshan, event updates, and spiritual wisdom directly to your inbox. Take part in the devotional activities and stay blessed.
                </p>
              </div>

              <div>
                {faqs.map((faq) => (
                  <FAQ key={faq.q} q={faq.q} a={faq.a} />
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}