"use client"

import dynamic from "next/dynamic"
import Hero from "@/components/Hero"
import Features from "@/components/Features"
import Showcase from "@/components/Showcase"
import ByokSection from "@/components/ByokSection"
import Visualizer from "@/components/Visualizer"
import Guide from "@/components/Guide"
import DownloadSection from "@/components/DownloadSection"

const WebGLShader = dynamic(() => import("@/components/WebGLShader"), { ssr: false })

export default function Home() {
  return (
    <>
      <div className="fixed inset-0 w-full h-full" style={{ zIndex: 0 }}>
        <WebGLShader />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#000000]/70 to-[#000000] pointer-events-none" style={{ zIndex: 1 }} />
      </div>

      <div className="relative" style={{ zIndex: 2 }}>
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4">
          <div className="surface-charcoal rounded-full px-2.5 py-2 flex items-center gap-1 border border-[rgba(255,255,255,0.08)]">
            <a href="#" className="px-4 py-1.5 text-[13px] font-medium text-white tracking-tight">
              mp33
            </a>
            <a href="#features" className="hidden sm:block px-3 py-1.5 text-[13px] text-[var(--color-ash)] hover:text-white transition-colors">
              Features
            </a>
            <a href="#showcase" className="hidden sm:block px-3 py-1.5 text-[13px] text-[var(--color-ash)] hover:text-white transition-colors">
              Gallery
            </a>
            <a href="#byok" className="hidden sm:block px-3 py-1.5 text-[13px] text-[var(--color-ash)] hover:text-white transition-colors">
              BYOK
            </a>
            <a href="#guide" className="hidden sm:block px-3 py-1.5 text-[13px] text-[var(--color-ash)] hover:text-white transition-colors">
              Guide
            </a>
            <a
              href="#download"
              className="ml-2 rounded-full bg-white text-black px-4 py-1.5 text-[13px] font-medium hover:opacity-90 transition-opacity"
            >
              Download
            </a>
          </div>
        </nav>

        <Hero />
        <Features />
        <Showcase />
        <Visualizer />
        <ByokSection />
        <Guide />
        <DownloadSection />

        <footer className="border-t border-[rgba(255,255,255,0.04)]">
          <div className="section-container py-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="caption text-[var(--color-slate)]">Built by Rishi Rohith.</p>
              <div className="flex items-center gap-6">
                <a href="https://github.com/rrcee" target="_blank" rel="noopener noreferrer" className="caption text-[var(--color-slate)] hover:text-white transition-colors">GitHub</a>
                <a href="#" className="caption text-[var(--color-slate)] hover:text-white transition-colors">Privacy</a>
                <a href="mailto:rishirohith.17@gmail.com" className="caption text-[var(--color-slate)] hover:text-white transition-colors">Contact</a>
              </div>
              <p className="caption text-[var(--color-slate)]">&copy; {new Date().getFullYear()} Mp33</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
