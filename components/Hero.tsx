"use client"

import { useEffect, useRef } from "react"

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return
      const scrollY = window.scrollY
      heroRef.current.style.transform = `translateY(${scrollY * 0.25}px)`
      heroRef.current.style.opacity = `${Math.max(0, 1 - scrollY / 500)}`
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div ref={heroRef} className="section-container text-center will-change-transform pt-32">
        <p className="caption mb-6 tracking-[0.25em] text-[var(--color-ash)]">
          VERSION 2.1.0 — ANDROID
        </p>

        <h1 className="heading-display max-w-4xl mx-auto mb-6 select-none">
          Your music.
          <br />
          <span className="text-[var(--color-mist)]">Offline.</span>
        </h1>

        <p className="body-text max-w-md mx-auto mb-10 text-[var(--color-silver)]">
          MP3, FLAC, WAV, AAC, OGG — a premium offline player for Android, built for sound.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a href="#download" className="btn-white text-[15px] px-7 py-[11px]">
            Download APK
          </a>
          <a href="#features" className="btn-dark text-[15px] px-7 py-[11px]">
            View Features
          </a>
        </div>

        <div className="mt-16 flex items-center justify-center gap-6 text-[11px] font-mono tracking-[0.15em] text-[var(--color-ash)]">
          <span>MP3</span>
          <span className="w-[3px] h-[3px] rounded-full bg-[var(--color-graphite)]" />
          <span>FLAC</span>
          <span className="w-[3px] h-[3px] rounded-full bg-[var(--color-graphite)]" />
          <span>WAV</span>
          <span className="w-[3px] h-[3px] rounded-full bg-[var(--color-graphite)]" />
          <span>AAC</span>
          <span className="w-[3px] h-[3px] rounded-full bg-[var(--color-graphite)]" />
          <span>OGG</span>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-30">
        <svg width="18" height="24" viewBox="0 0 18 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M9 2v14M3 10l6 6 6-6" />
        </svg>
      </div>
    </section>
  )
}
