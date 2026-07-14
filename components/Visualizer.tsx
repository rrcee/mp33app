"use client"

import { useEffect, useRef } from "react"

const BAR_COUNT = 64

export default function Visualizer() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animId: number
    const bars: { height: number; target: number; speed: number }[] = []

    for (let i = 0; i < BAR_COUNT; i++) {
      bars.push({ height: 0, target: 0, speed: 0.04 + Math.random() * 0.06 })
    }

    const resize = () => {
      if (!canvas) return
      canvas.width = window.innerWidth
      canvas.height = 200
    }
    resize()
    window.addEventListener("resize", resize)

    const draw = () => {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const barWidth = canvas.width / BAR_COUNT
      const gap = 1

      for (let i = 0; i < BAR_COUNT; i++) {
        const bar = bars[i]
        bar.target = Math.random() * 0.7 + 0.1
        bar.height += (bar.target - bar.height) * bar.speed

        const h = bar.height * canvas.height * 0.85
        const x = i * barWidth

        const alpha = 0.15 + (h / canvas.height) * 0.6

        ctx.fillStyle = `rgba(168, 85, 247, ${alpha})`
        ctx.beginPath()
        const w = Math.max(barWidth - gap, 1)
        const r = w / 2
        ctx.roundRect(x + gap / 2, canvas.height - h, w, h, [r, r, 0, 0])
        ctx.fill()
      }

      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener("resize", resize)
    }
  }, [])

  return (
    <section id="visualizer">
      <div className="section-container pb-0">
        <div className="max-w-2xl mb-10">
          <p className="section-label">Visualizer</p>
          <h2 className="heading mb-0">
            Feel the frequency
          </h2>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        className="w-full pointer-events-none"
        style={{ height: "200px", opacity: 0.5 }}
      />
    </section>
  )
}
