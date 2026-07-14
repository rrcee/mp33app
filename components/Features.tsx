"use client"

import { useEffect, useRef } from "react"

const FEATURES = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: "True Offline",
    desc: "No streaming, no subscriptions. Your music lives on your device, always.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    ),
    title: "Multi-Format",
    desc: "MP3, FLAC, WAV, AAC, OGG, Opus — we speak every format your music uses.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 20V10" />
        <path d="M10 20V4" />
        <path d="M14 20V8" />
        <path d="M18 20V6" />
      </svg>
    ),
    title: "10-Band EQ",
    desc: "Professional equalizer with presets and custom curves for every genre.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
        <rect x="9" y="3" width="6" height="4" rx="1" />
        <path d="M9 14l2 2 4-4" />
      </svg>
    ),
    title: "Smart Playlists",
    desc: "Auto-generated playlists by mood, genre, and listening habits.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
    title: "Premium UI",
    desc: "Clean, thoughtful design with fluid transitions and haptic feedback.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    title: "Lightweight",
    desc: "Under 8MB. Built with Jetpack Compose for silky performance.",
  },
]

const CARD_SURFACES = [
  "surface-deep-navy",
  "surface-indigo",
  "surface-obsidian",
  "surface-indigo",
  "surface-obsidian",
  "surface-deep-navy",
]

export default function Features() {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible")
        })
      },
      { threshold: 0.08 }
    )
    cardsRef.current.forEach((c) => c && observer.observe(c))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="features">
      <div className="section-container">
        <div className="max-w-2xl mb-10 md:mb-14">
          <p className="section-label">Features</p>
          <h2 className="heading-lg mb-3 md:mb-4">
            Built around your music
          </h2>
          <p className="body-text text-[var(--color-silver)]">
            Every detail, from playback to playlist management, designed to stay out of the way.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {FEATURES.map((feature, i) => (
            <div
              key={i}
              ref={(el) => { cardsRef.current[i] = el }}
              className={`reveal reveal-delay-${(i % 3) + 1} ${CARD_SURFACES[i]} card card-hover p-6 md:p-8`}
            >
              <div className="w-10 h-10 rounded-lg bg-[var(--color-charcoal)] flex items-center justify-center text-[var(--color-electric-signal)] mb-5">
                {feature.icon}
              </div>
              <h3 className="subheading text-[20px] md:text-[22px] mb-2">{feature.title}</h3>
              <p className="body-sm text-[var(--color-ash)]">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
