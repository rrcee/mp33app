"use client"

import { useRef, useState, useEffect, useCallback } from "react"
import Image from "next/image"

const IMAGES = [
  { src: "/image1.jpeg", alt: "Now Playing" },
  { src: "/image2.jpeg", alt: "Playlist View" },
  { src: "/image3.jpeg", alt: "Equalizer" },
  { src: "/image4.jpeg", alt: "Library" },
]

export default function Showcase() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const scrollToIndex = useCallback((index: number) => {
    const track = trackRef.current
    if (!track) return
    const child = track.children[index] as HTMLElement
    if (!child) return
    const scrollLeft = child.offsetLeft - (track.clientWidth - child.offsetWidth) / 2
    track.scrollTo({ left: scrollLeft, behavior: "smooth" })
    setActiveIndex(index)
  }, [])

  useEffect(() => {
    if (isPaused) return
    const interval = setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % IMAGES.length
        const track = trackRef.current
        if (track) {
          const child = track.children[next] as HTMLElement
          if (child) {
            const scrollLeft = child.offsetLeft - (track.clientWidth - child.offsetWidth) / 2
            track.scrollTo({ left: scrollLeft, behavior: "smooth" })
          }
        }
        return next
      })
    }, 3500)
    return () => clearInterval(interval)
  }, [isPaused])

  const handleScroll = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const center = track.scrollLeft + track.clientWidth / 2
    for (let i = 0; i < track.children.length; i++) {
      const child = track.children[i] as HTMLElement
      const childCenter = child.offsetLeft + child.offsetWidth / 2
      if (Math.abs(childCenter - center) < child.offsetWidth / 2) {
        setActiveIndex(i)
        break
      }
    }
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    track.addEventListener("scroll", handleScroll, { passive: true })
    return () => track.removeEventListener("scroll", handleScroll)
  }, [handleScroll])

  return (
    <section id="showcase">
      <div className="section-container pb-6 md:pb-8">
        <div className="max-w-2xl mb-10 md:mb-14">
          <p className="section-label">Gallery</p>
          <h2 className="heading-lg mb-3 md:mb-4">
            See it in action
          </h2>
          <p className="body-text text-[var(--color-silver)]">
            A look at the most thoughtful music player on Android.
          </p>
        </div>
      </div>

      <div className="relative">
        <div
          ref={trackRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          className="carousel-track hide-scrollbar flex gap-4 md:gap-6 overflow-x-auto px-[calc(50vw-120px)] md:px-[calc(50vw-150px)] pb-12 md:pb-16 cursor-grab select-none"
        >
          {IMAGES.map((img, i) => (
            <div
              key={i}
              className="relative flex-shrink-0 w-[220px] md:w-[300px] aspect-[9/19] phone-frame overflow-hidden transition-all duration-700 ease-out"
              style={{
                transform: i === activeIndex ? "scale(1)" : "scale(0.85) translateZ(0)",
                opacity: i === activeIndex ? 1 : 0.15,
              }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 220px, 300px"
              />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[35%] h-[14px] md:h-[16px] bg-[var(--color-midnight)] rounded-b-xl z-10" />
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 pb-10 md:pb-14">
          {IMAGES.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToIndex(i)}
              className="transition-all duration-300 rounded-full cursor-pointer"
              style={{
                width: i === activeIndex ? 24 : 5,
                height: 5,
                background: i === activeIndex ? "var(--color-white)" : "rgba(255,255,255,0.12)",
              }}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
