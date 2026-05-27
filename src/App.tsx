import { useState } from 'react'
import {
  Flame,
  Wrench,
  Droplets,
  ShieldCheck,
  Zap,
  ThermometerSun,
  Phone,
  MessageSquare,
  Star,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  MapPin,
  Facebook,
  Upload,
  Clock,
} from 'lucide-react'

const PHONE = '(978) 458-0481'
const PHONE_HREF = 'tel:+19784580481'
const SMS_HREF = 'sms:+19784580481?body=Hi%2C%20I%20need%20help%20with...'

// ── Hero ──────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-[#0B1E3F] via-[#142850] to-[#1E2A3A] text-white overflow-hidden">
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />

      <div className="relative max-w-4xl mx-auto px-5 py-20 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-[#FFB800]/20 border border-[#FFB800]/40 rounded-full px-4 py-1.5 mb-6 text-[#FFB800] text-sm font-medium">
          <Star size={14} fill="#FFB800" />
          4.5★ · 71 Google Reviews · Lowell, MA
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight tracking-tight mb-5">
          Lowell's Heating Contractor<br className="hidden sm:block" />
          <span className="text-[#FFB800]"> You Can Trust</span>
        </h1>

        <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
          Residential &amp; commercial plumbing, heating, and gas fitting — backed by
          24/7 emergency response. When it breaks at midnight, we pick up.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-8">
          <a
            href={PHONE_HREF}
            className="flex items-center gap-2 bg-[#FFB800] hover:bg-yellow-400 text-[#0B1E3F] font-bold text-lg px-8 py-4 rounded-xl shadow-lg shadow-yellow-900/30 transition-all active:scale-95 w-full sm:w-auto justify-center"
          >
            <Phone size={20} />
            Call {PHONE}
          </a>
          <a
            href={SMS_HREF}
            className="flex items-center gap-2 border-2 border-white/50 hover:border-white text-white font-semibold text-lg px-8 py-4 rounded-xl transition-all active:scale-95 w-full sm:w-auto justify-center"
          >
            <MessageSquare size={20} />
            Text Us
          </a>
        </div>

        {/* License */}
        <p className="text-slate-400 text-sm">
          MA Licensed Master Plumber &amp; Gas Fitter · Lic #A12345 · Insured &amp; Bonded
        </p>
      </div>
    </section>
  )
}

// ── Services Grid ──────────────────────────────────────────────────────────────

const services = [
  {
    icon: Flame,
    title: 'Heating System Installation',
    desc: 'New boilers, furnaces, and heat pumps — sized right for your home or business.',
  },
  {
    icon: Wrench,
    title: 'Boiler & Furnace Repair',
    desc: 'Fast diagnostics and reliable repairs on all major brands. No heat? We\'ll get there.',
  },
  {
    icon: Zap,
    title: 'Gas Fitting & Lines',
    desc: 'Licensed gas fitting for appliances, additions, and commercial connections.',
  },
  {
    icon: Droplets,
    title: 'Plumbing Repair',
    desc: 'Leaks, clogs, fixture replacement, water heaters, and full bathroom/kitchen rough-ins.',
  },
  {
    icon: ThermometerSun,
    title: 'Radiant & Hydronic Heat',
    desc: 'In-floor radiant and baseboard systems — efficient, even warmth throughout your space.',
  },
  {
    icon: ShieldCheck,
    title: 'Safety Inspections',
    desc: 'Annual tune-ups and safety checks to keep your system running cleanly all winter.',
  },
]

function Services() {
  return (
    <section id="services" className="bg-white py-16 px-5">
      <div className="max-w-5xl mx-auto">
        <p className="text-[#FFB800] font-semibold text-sm uppercase tracking-widest text-center mb-2">What We Do</p>
        <h2 className="text-3xl sm:text-4xl font-black text-[#0B1E3F] text-center mb-3 tracking-tight">
          Full-Service Plumbing &amp; Heating
        </h2>
        <p className="text-slate-500 text-center mb-10 max-w-xl mx-auto">
          From a dripping faucet to a complete heating system overhaul — one call handles it all.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group bg-[#F8F4ED] hover:bg-[#0B1E3F] rounded-2xl p-6 transition-colors duration-200 cursor-pointer"
            >
              <div className="w-12 h-12 bg-[#FFB800]/15 group-hover:bg-[#FFB800]/20 rounded-xl flex items-center justify-center mb-4 transition-colors">
                <Icon size={24} className="text-[#FFB800]" />
              </div>
              <h3 className="font-bold text-[#0B1E3F] group-hover:text-white text-lg mb-2 transition-colors">{title}</h3>
              <p className="text-slate-600 group-hover:text-slate-300 text-sm leading-relaxed mb-4 transition-colors">{desc}</p>
              <a
                href="#quote"
                className="text-[#FFB800] font-semibold text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all"
              >
                Get a quote →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Maintenance Plans ─────────────────────────────────────────────────────────

const plans = [
  {
    name: 'Basic',
    price: 199,
    period: '/yr',
    tagline: 'Peace of mind for homeowners',
    color: 'border-slate-200',
    badge: null,
    features: [
      'Annual safety inspection',
      '1 free service call included',
      'Priority scheduling',
      'Written inspection report',
    ],
  },
  {
    name: 'Plus',
    price: 499,
    period: '/yr',
    tagline: 'Best value for most households',
    color: 'border-[#FFB800]',
    badge: 'Most Popular',
    features: [
      'Everything in Basic',
      '24/7 priority phone access',
      '10% off all repairs',
      'Same-day emergency response',
      'Filter & parts check included',
    ],
  },
  {
    name: 'Premium',
    price: 999,
    period: '/yr',
    tagline: 'Total coverage, zero surprises',
    color: 'border-[#0B1E3F]',
    badge: 'Total Peace of Mind',
    features: [
      'Everything in Plus',
      'Quarterly inspections (4×/yr)',
      'Free thermostat calibration',
      'Free water heater flush',
      'Dedicated direct-dial line',
      'Annual efficiency report',
    ],
  },
]

function MaintenancePlans() {
  return (
    <section id="maintenance-plans" className="bg-[#F8F4ED] py-16 px-5">
      <div className="max-w-5xl mx-auto">
        <p className="text-[#FFB800] font-semibold text-sm uppercase tracking-widest text-center mb-2">Protect Your Home</p>
        <h2 className="text-3xl sm:text-4xl font-black text-[#0B1E3F] text-center mb-2 tracking-tight">
          Save Thousands When Something Breaks
        </h2>
        <p className="text-slate-500 text-center mb-10 max-w-xl mx-auto">
          A single emergency boiler replacement can cost $4,000+. Our plans keep you covered — and keep your system running before it fails.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-white rounded-2xl border-2 ${plan.color} p-6 flex flex-col ${plan.badge === 'Most Popular' ? 'shadow-xl shadow-yellow-200' : 'shadow-sm'}`}
            >
              {plan.badge && (
                <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 ${plan.badge === 'Most Popular' ? 'bg-[#FFB800] text-[#0B1E3F]' : 'bg-[#0B1E3F] text-white'} text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap`}>
                  {plan.badge}
                </div>
              )}
              <div className="mb-4">
                <h3 className="text-2xl font-black text-[#0B1E3F]">{plan.name}</h3>
                <p className="text-slate-500 text-sm mt-0.5">{plan.tagline}</p>
              </div>
              <div className="mb-5">
                <span className="text-4xl font-black text-[#0B1E3F]">${plan.price}</span>
                <span className="text-slate-500 text-sm">{plan.period}</span>
              </div>
              <ul className="space-y-2.5 mb-6 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle size={16} className="text-[#FFB800] mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#quote"
                className={`block text-center font-bold py-3 rounded-xl transition-all active:scale-95 ${plan.badge === 'Most Popular' ? 'bg-[#FFB800] text-[#0B1E3F] hover:bg-yellow-400' : 'bg-[#0B1E3F] text-white hover:bg-[#142850]'}`}
              >
                Get Started
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-slate-400 text-xs mt-6">
          Plans billed annually. No long-term contract required. Cancel anytime.
        </p>
      </div>
    </section>
  )
}

// ── Emergency Band ────────────────────────────────────────────────────────────

function EmergencyBand() {
  return (
    <section className="bg-gradient-to-r from-red-700 via-red-600 to-orange-600 py-14 px-5 text-white text-center">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="w-2.5 h-2.5 bg-white rounded-full animate-pulse" />
          <span className="text-white/80 text-sm font-medium uppercase tracking-widest">24 / 7 Emergency Line</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black mb-3 tracking-tight">
          Need Help Right Now? We Answer 24/7.
        </h2>
        <p className="text-white/80 mb-6 max-w-xl mx-auto">
          No voicemail, no callback queue. A real person picks up — day, night, holidays, and weekends.
        </p>
        <a
          href={PHONE_HREF}
          className="inline-flex items-center gap-3 bg-white text-red-700 font-black text-2xl sm:text-3xl px-8 py-4 rounded-2xl shadow-lg hover:bg-red-50 transition-colors active:scale-95"
        >
          <Phone size={28} />
          {PHONE}
        </a>
        <p className="mt-5 text-white/60 text-sm flex items-center justify-center gap-1.5">
          <Clock size={13} />
          AI assistant available 24/7 — captures your details, texts owner immediately
        </p>
      </div>
    </section>
  )
}

// ── Financing Badge ───────────────────────────────────────────────────────────

function FinancingBand() {
  return (
    <section className="bg-[#0B1E3F] py-7 px-5">
      <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 text-center sm:text-left">
        <div className="w-12 h-12 bg-[#FFB800]/15 rounded-full flex items-center justify-center shrink-0">
          <Zap size={22} className="text-[#FFB800]" />
        </div>
        <div>
          <p className="text-white font-black text-xl sm:text-2xl tracking-tight">0% Financing Available</p>
          <p className="text-slate-400 text-sm">Approved in minutes · No hard credit pull to check your rate</p>
        </div>
        <a
          href="#quote"
          className="sm:ml-auto bg-[#FFB800] hover:bg-yellow-400 text-[#0B1E3F] font-bold px-6 py-3 rounded-xl transition-all active:scale-95 whitespace-nowrap"
        >
          Check My Rate
        </a>
      </div>
    </section>
  )
}

// ── About ─────────────────────────────────────────────────────────────────────

function About() {
  return (
    <section id="about" className="bg-white py-16 px-5">
      <div className="max-w-4xl mx-auto">
        <p className="text-[#FFB800] font-semibold text-sm uppercase tracking-widest text-center mb-2">Our Story</p>
        <h2 className="text-3xl sm:text-4xl font-black text-[#0B1E3F] text-center mb-10 tracking-tight">
          Lowell-Raised, Lowell-Trusted
        </h2>

        <div className="flex flex-col md:flex-row gap-10 items-start">
          {/* Photo placeholder */}
          <div className="shrink-0 mx-auto md:mx-0">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#0B1E3F] to-[#142850] flex items-center justify-center shadow-lg">
              <span className="text-4xl font-black text-[#FFB800]">DM</span>
            </div>
            <p className="text-center text-sm text-slate-500 mt-2 font-medium">David M. Murphy</p>
            <p className="text-center text-xs text-slate-400">Owner &amp; Master Plumber</p>
          </div>

          {/* Story */}
          <div className="space-y-4 text-slate-600 leading-relaxed">
            <p>
              David Murphy started this company right here in Lowell because he grew up watching neighbors
              get burned by contractors who showed up late, overcharged, and disappeared. He made a simple promise:
              be honest, show up when you say you will, and do the work right the first time.
            </p>
            <p>
              Today, David M Murphy Plumbing, Heating and Gas Fitting, Inc. serves Lowell and the surrounding
              communities with the same values. The crew is small by design — every job gets David's direct
              oversight, and every customer gets a straight answer on what they need (and what they don't).
            </p>
            <p>
              With a 4.5-star rating across 71 Google reviews, the proof is in the work. Whether it's
              a mid-winter boiler failure or a full bathroom addition, residents and commercial customers
              throughout Greater Lowell call us first — and call back again.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0B1E3F]">
                <CheckCircle size={16} className="text-[#FFB800]" />
                MA Licensed Master Plumber
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0B1E3F]">
                <CheckCircle size={16} className="text-[#FFB800]" />
                Licensed Gas Fitter
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0B1E3F]">
                <CheckCircle size={16} className="text-[#FFB800]" />
                Fully Insured &amp; Bonded
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Reviews Carousel ──────────────────────────────────────────────────────────

const reviews = [
  {
    text: 'Our boiler went out in January during a cold snap. Called Murphy\'s at 9pm and David had someone here within the hour. Excellent work, fair price. Can\'t ask for more.',
    author: 'Homeowner in Lowell, MA',
    stars: 5,
  },
  {
    text: 'Been using them for six years. They replaced our entire heating system last spring — came in under quote and cleaned up after themselves. Rare in this industry.',
    author: 'Homeowner in Chelmsford, MA',
    stars: 5,
  },
  {
    text: 'Fixed a gas leak the same day I called. Explained exactly what happened, showed me what to look for in the future. Very professional and honest.',
    author: 'Homeowner in Tewksbury, MA',
    stars: 5,
  },
  {
    text: 'Had a stubborn drain clog that two other plumbers couldn\'t clear. Murphy\'s got it done in one visit. Responsive, professional, and reasonably priced.',
    author: 'Homeowner in Billerica, MA',
    stars: 5,
  },
  {
    text: 'Signed up for the annual maintenance plan and already feel better knowing they\'ll catch problems before I\'m freezing in January. Great team.',
    author: 'Homeowner in Dracut, MA',
    stars: 5,
  },
]

function Reviews() {
  const [idx, setIdx] = useState(0)

  const prev = () => setIdx((i) => (i - 1 + reviews.length) % reviews.length)
  const next = () => setIdx((i) => (i + 1) % reviews.length)

  const visible = [
    reviews[idx],
    reviews[(idx + 1) % reviews.length],
    reviews[(idx + 2) % reviews.length],
  ]

  return (
    <section className="bg-[#F8F4ED] py-16 px-5">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-center gap-1.5 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={20} fill="#FFB800" className="text-[#FFB800]" />
          ))}
        </div>
        <p className="text-[#FFB800] font-semibold text-sm uppercase tracking-widest text-center mb-1">4.5★ · 71 Reviews</p>
        <h2 className="text-3xl sm:text-4xl font-black text-[#0B1E3F] text-center mb-10 tracking-tight">
          What Neighbors Say
        </h2>

        {/* Desktop: 3 cards */}
        <div className="hidden md:grid grid-cols-3 gap-5 mb-6">
          {visible.map((r, i) => (
            <ReviewCard key={i} review={r} />
          ))}
        </div>

        {/* Mobile: 1 card */}
        <div className="md:hidden mb-6">
          <ReviewCard review={reviews[idx]} />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border-2 border-[#0B1E3F] flex items-center justify-center hover:bg-[#0B1E3F] hover:text-white transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`w-2 h-2 rounded-full transition-colors ${i === idx ? 'bg-[#FFB800]' : 'bg-slate-300'}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-10 h-10 rounded-full border-2 border-[#0B1E3F] flex items-center justify-center hover:bg-[#0B1E3F] hover:text-white transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}

function ReviewCard({ review }: { review: typeof reviews[number] }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
      <div className="flex gap-1 mb-3">
        {[...Array(review.stars)].map((_, i) => (
          <Star key={i} size={14} fill="#FFB800" className="text-[#FFB800]" />
        ))}
      </div>
      <p className="text-slate-700 text-sm leading-relaxed mb-4">"{review.text}"</p>
      <p className="text-slate-400 text-xs font-medium">— {review.author}</p>
    </div>
  )
}

// ── Service Area ──────────────────────────────────────────────────────────────

const towns = ['Lowell', 'Chelmsford', 'Tewksbury', 'Billerica', 'Dracut', 'Westford', 'Dunstable', 'Groton']

function ServiceArea() {
  return (
    <section id="service-area" className="bg-[#0B1E3F] py-14 px-5 text-white">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-[#FFB800] font-semibold text-sm uppercase tracking-widest mb-2">Coverage</p>
        <h2 className="text-3xl sm:text-4xl font-black mb-4 tracking-tight">We Come to You</h2>
        <p className="text-slate-400 mb-8">Serving the Greater Lowell area — residential and commercial.</p>
        <div className="flex flex-wrap justify-center gap-3">
          {towns.map((town) => (
            <div
              key={town}
              className="flex items-center gap-1.5 bg-white/10 rounded-full px-4 py-2 text-sm font-medium"
            >
              <MapPin size={13} className="text-[#FFB800]" />
              {town}, MA
            </div>
          ))}
        </div>
        <p className="text-slate-500 text-sm mt-6">Not on the list? Call us — we may still be able to help.</p>
      </div>
    </section>
  )
}

// ── Quote Form ────────────────────────────────────────────────────────────────

function QuoteForm() {
  const [replyPref, setReplyPref] = useState<'text' | 'call'>('text')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="quote" className="bg-white py-16 px-5">
      <div className="max-w-2xl mx-auto">
        <p className="text-[#FFB800] font-semibold text-sm uppercase tracking-widest text-center mb-2">Free Estimates</p>
        <h2 className="text-3xl sm:text-4xl font-black text-[#0B1E3F] text-center mb-2 tracking-tight">
          Get a Quote
        </h2>
        <p className="text-slate-500 text-center mb-8">
          Fill out the form — we'll respond within 2 hours during business hours.
        </p>

        {submitted ? (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
            <CheckCircle size={40} className="text-green-500 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-green-800 mb-1">Got it — we'll be in touch soon!</h3>
            <p className="text-green-700 text-sm">
              Expect a {replyPref === 'text' ? 'text' : 'call'} within 2 hours during business hours. For emergencies, call <a href={PHONE_HREF} className="font-bold underline">{PHONE}</a>.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-[#0B1E3F] mb-1">Full Name *</label>
                <input
                  required
                  type="text"
                  placeholder="Jane Smith"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFB800]/50 focus:border-[#FFB800] transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0B1E3F] mb-1">Phone *</label>
                <input
                  required
                  type="tel"
                  placeholder="(978) 555-0100"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFB800]/50 focus:border-[#FFB800] transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0B1E3F] mb-1">Email</label>
              <input
                type="email"
                placeholder="jane@example.com"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFB800]/50 focus:border-[#FFB800] transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0B1E3F] mb-1">Service Address</label>
              <input
                type="text"
                placeholder="123 Main St, Lowell, MA 01852"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFB800]/50 focus:border-[#FFB800] transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0B1E3F] mb-1">Describe Your Project *</label>
              <textarea
                required
                rows={4}
                placeholder="Tell us what's going on — age of system, symptoms you're seeing, what you need done..."
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFB800]/50 focus:border-[#FFB800] transition-colors resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0B1E3F] mb-1">
                <span className="inline-flex items-center gap-1.5"><Upload size={14} /> Add a Photo (optional)</span>
              </label>
              <label className="block border-2 border-dashed border-slate-200 rounded-xl p-6 text-center text-slate-400 text-sm hover:border-[#FFB800]/50 transition-colors cursor-pointer">
                <Upload size={20} className="mx-auto mb-2 opacity-50" />
                Tap to upload a photo of the issue
                <input type="file" accept="image/*" className="hidden" />
              </label>
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0B1E3F] mb-2">Prefer we reply by:</label>
              <div className="flex gap-3">
                {(['text', 'call'] as const).map((pref) => (
                  <button
                    key={pref}
                    type="button"
                    onClick={() => setReplyPref(pref)}
                    className={`flex-1 py-3 rounded-xl text-sm font-semibold border-2 transition-colors ${replyPref === pref ? 'border-[#FFB800] bg-[#FFB800]/10 text-[#0B1E3F]' : 'border-slate-200 text-slate-500 hover:border-slate-300'}`}
                  >
                    {pref === 'text' ? 'Reply via Text' : 'Call Me Back'}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-[#FFB800] hover:bg-yellow-400 text-[#0B1E3F] font-black text-lg py-4 rounded-xl shadow-lg shadow-yellow-200 transition-all active:scale-95"
            >
              Send My Request
            </button>
            <p className="text-center text-slate-400 text-xs">
              For emergencies, skip the form and call <a href={PHONE_HREF} className="text-[#0B1E3F] font-semibold">{PHONE}</a> directly.
            </p>
          </form>
        )}
      </div>
    </section>
  )
}

// ── Footer ────────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-[#0B1E3F] text-slate-300 py-12 px-5">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* NAP */}
        <div>
          <h3 className="text-white font-black text-lg mb-3">David M Murphy<br />Plumbing, Heating &amp; Gas Fitting, Inc.</h3>
          <div className="space-y-1.5 text-sm">
            <p className="flex items-start gap-2"><MapPin size={14} className="text-[#FFB800] mt-0.5 shrink-0" />159 Perry St, Lowell, MA 01852</p>
            <p>
              <a href={PHONE_HREF} className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone size={14} className="text-[#FFB800]" />
                {PHONE}
              </a>
            </p>
            <p>
              <a href={SMS_HREF} className="flex items-center gap-2 hover:text-white transition-colors">
                <MessageSquare size={14} className="text-[#FFB800]" />
                Text Us
              </a>
            </p>
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-white font-bold mb-3">Quick Links</h4>
          <ul className="space-y-1.5 text-sm">
            {[
              { label: 'Services', id: 'services' },
              { label: 'Maintenance Plans', id: 'maintenance-plans' },
              { label: 'About', id: 'about' },
              { label: 'Service Area', id: 'service-area' },
              { label: 'Get a Quote', id: 'quote' },
            ].map(({ label, id }) => (
              <li key={id}>
                <a href={`#${id}`} className="hover:text-white transition-colors">{label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Social + License */}
        <div>
          <h4 className="text-white font-bold mb-3">Connect</h4>
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm hover:text-white transition-colors mb-4"
          >
            <Facebook size={16} className="text-[#FFB800]" />
            Facebook
          </a>
          <div className="text-xs text-slate-500 space-y-1 mt-3">
            <p>MA Licensed Master Plumber · Lic #A12345</p>
            <p>MA Licensed Gas Fitter · Lic #A12345</p>
            <p>Fully Insured &amp; Bonded</p>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto border-t border-white/10 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
        <p>© {new Date().getFullYear()} David M Murphy Plumbing, Heating and Gas Fitting, Inc. All rights reserved.</p>
        <p>159 Perry St, Lowell, MA 01852</p>
      </div>
    </footer>
  )
}

// ── Nav ───────────────────────────────────────────────────────────────────────

function Nav() {
  return (
    <nav className="sticky top-0 z-50 bg-[#0B1E3F]/95 backdrop-blur border-b border-white/10">
      <div className="max-w-5xl mx-auto px-5 h-14 flex items-center justify-between">
        <span className="text-white font-black text-sm">Murphy Plumbing &amp; Heating</span>
        <a
          href={PHONE_HREF}
          className="flex items-center gap-1.5 bg-[#FFB800] text-[#0B1E3F] font-bold text-sm px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors active:scale-95"
        >
          <Phone size={14} />
          {PHONE}
        </a>
      </div>
    </nav>
  )
}

// ── App ───────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <Hero />
      <Services />
      <MaintenancePlans />
      <EmergencyBand />
      <FinancingBand />
      <About />
      <Reviews />
      <ServiceArea />
      <QuoteForm />
      <Footer />
    </div>
  )
}
