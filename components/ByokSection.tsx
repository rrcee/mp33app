"use client"

import { useEffect, useRef } from "react"

const PROVIDERS = [
  {
    name: "Gemini",
    tag: "Google AI",
    desc: "AI-powered lyrics, track info, and smart recommendations via Google Gemini.",
  },
  {
    name: "OpenAI",
    tag: "ChatGPT",
    desc: "Natural language music queries, playlist generation, and artist insights.",
  },
  {
    name: "Lyrics API",
    tag: "Genius / Musixmatch",
    desc: "Sync lyrics, karaoke mode, and song annotations from your preferred provider.",
  },
  {
    name: "Custom Endpoint",
    tag: "BYOK",
    desc: "Point to any compatible API. Your key, your provider, your rules.",
  },
]

const CARD_SURFACES = ["surface-deep-navy", "surface-indigo", "surface-indigo", "surface-deep-navy"]

export default function ByokSection() {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible")
        })
      },
      { threshold: 0.1 }
    )
    cardsRef.current.forEach((c) => c && observer.observe(c))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="byok">
      <div className="section-container">
        <div className="max-w-2xl mb-16">
          <p className="section-label">Bring Your Own Key</p>
          <h2 className="heading-lg mb-4">
            Powered by <span className="text-[var(--color-electric-signal)]">your</span> keys
          </h2>
          <p className="body-text text-[var(--color-silver)]">
            Connect your own API keys for AI features. No lock-in, no subscriptions.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 max-w-3xl">
          {PROVIDERS.map((provider, i) => (
            <div
              key={i}
              ref={(el) => { cardsRef.current[i] = el }}
              className={`reveal reveal-delay-${(i % 2) + 1} ${CARD_SURFACES[i]} card card-hover p-6`}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-[var(--color-electric-signal)]" />
                <span className="caption text-[11px] text-[var(--color-silver)] uppercase tracking-[0.15em]">
                  {provider.tag}
                </span>
              </div>
              <h3 className="subheading text-[20px] mb-1.5">{provider.name}</h3>
              <p className="body-sm text-[var(--color-ash)]">{provider.desc}</p>
            </div>
          ))}
        </div>

        <p className="mt-6 caption text-center text-[var(--color-slate)]">
          Your keys are stored locally. Never sent to any server.
        </p>
      </div>
    </section>
  )
}
