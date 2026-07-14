import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Mp33 — Offline Music Player",
  description:
    "A premium offline MP3 player for Android. MP3, FLAC, WAV, and more. Built by Rishi Rohith.",
  keywords: ["mp3 player", "offline music", "android app", "music player", "mp33"],
  openGraph: {
    title: "Mp33 — Offline Music Player",
    description: "A premium offline music experience for Android.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="bg-[#000000] text-white min-h-screen">{children}</body>
    </html>
  )
}
