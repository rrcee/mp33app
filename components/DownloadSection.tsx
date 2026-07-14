"use client"

import { useEffect, useRef } from "react"

export default function DownloadSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible")
        })
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="download">
      <div className="section-container">
        <div
          ref={sectionRef}
          className="reveal max-w-lg mx-auto text-center surface-obsidian card p-10 md:p-12"
        >
          <div className="w-12 h-12 rounded-xl bg-[var(--color-charcoal)] flex items-center justify-center mx-auto mb-8">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-electric-signal)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </div>

          <h2 className="heading mb-2">
            Get <span className="text-[var(--color-electric-signal)]">Mp33</span>
          </h2>
          <p className="body-sm text-[var(--color-fog)] mb-1">Version 2.1.0 — 7.8 MB</p>
          <p className="caption text-[var(--color-slate)] mb-8">Android 8.0+ — ARM64 &amp; x86_64</p>

          <a
            href="/mp33.apk"
            download
            className="btn-white text-[15px] px-10 py-[13px] inline-flex items-center gap-3"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
              <line x1="8" y1="6" x2="16" y2="6" />
              <line x1="12" y1="10" x2="12" y2="18" />
              <line x1="8" y1="14" x2="16" y2="14" />
            </svg>
            Download APK
          </a>

          <p className="mt-6 caption text-[var(--color-slate)]">
            SHA-256: a3f2c8... — Signed with release key
          </p>
        </div>
      </div>
    </section>
  )
}
