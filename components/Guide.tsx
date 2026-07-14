"use client"

import { useEffect, useRef } from "react"

const STEPS = [
  {
    num: 1,
    title: "Enable Unknown Sources",
    desc: 'Go to Settings → Security → Enable "Install from Unknown Sources" on your Android device.',
  },
  {
    num: 2,
    title: "Download the APK",
    desc: "Tap the download button above to get the latest Mp33 APK file directly on your device.",
  },
  {
    num: 3,
    title: "Open the File",
    desc: "Navigate to your Downloads folder and tap the mp33.apk file to begin installation.",
  },
  {
    num: 4,
    title: "Verify & Install",
    desc: "Review the permissions and tap Install. The app weighs under 8MB — it'll be ready in seconds.",
  },
  {
    num: 5,
    title: "Import Your Music",
    desc: "Open Mp33, grant storage access, and it will automatically scan for all audio files.",
  },
  {
    num: 6,
    title: "Enjoy Premium Sound",
    desc: "Customize your EQ, create playlists, and experience music the way it was meant to be heard.",
  },
]

const SURFACES = [
  "surface-deep-navy",
  "surface-indigo",
  "surface-obsidian",
  "surface-deep-navy",
  "surface-indigo",
  "surface-obsidian",
]

export default function Guide() {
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
    <section id="guide">
      <div className="section-container">
        <div className="max-w-2xl mb-16">
          <p className="section-label">Guide</p>
          <h2 className="heading-lg mb-4">
            Sideloading guide
          </h2>
          <p className="body-text text-[var(--color-silver)]">
            Get Mp33 on your Android device in minutes. No Play Store required.
          </p>
        </div>

        <div className="max-w-3xl space-y-3">
          {STEPS.map((step, i) => (
            <div
              key={i}
              ref={(el) => { cardsRef.current[i] = el }}
              className={`reveal reveal-delay-${Math.min(i + 1, 4)} ${SURFACES[i]} card card-hover p-5 md:p-6 flex items-start gap-5`}
            >
              <span className="heading text-[28px] leading-none text-[var(--color-electric-signal)] font-semibold shrink-0 w-10">
                {String(step.num).padStart(2, "0")}
              </span>
              <div>
                <h3 className="subheading text-[18px] mb-1">{step.title}</h3>
                <p className="body-sm text-[var(--color-ash)]">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
