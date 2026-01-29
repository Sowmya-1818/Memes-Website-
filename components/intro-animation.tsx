"use client"

import { useEffect, useState } from "react"

export function IntroAnimation() {
  const [isVisible, setIsVisible] = useState(true)
  const [step, setStep] = useState(0)

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 200),
      setTimeout(() => setStep(2), 500),
      setTimeout(() => setStep(3), 800),
      setTimeout(() => setStep(4), 1100),
      setTimeout(() => setStep(5), 1400),
      setTimeout(() => {
        setIsVisible(false)
      }, 3500),
    ]

    return () => timers.forEach(clearTimeout)
  }, [])

  if (!isVisible) return null

  const letters = ["M", "E", "M", "E", "S"]
  const memeImages = [
    "/meme-1.png",
    "/meme-2.png",
    "/meme-3.png",
    "/meme-4.png",
    "/meme-5.png",
    "/meme-6.png",
    "/meme-7.png",
    "/meme-8.png",
    "/meme-9.png",
  ]

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-[#0a0a0a] flex items-center justify-center overflow-hidden transition-opacity duration-1000 ${
        step >= 6 ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="absolute inset-0 grid grid-cols-3 gap-4 p-4 opacity-50">
        {memeImages.map((image, i) => (
          <div
            key={i}
            className="relative w-full h-full rounded-lg overflow-hidden animate-float"
            style={{
              animationDelay: `${i * 0.2}s`,
              animationDuration: `${4 + (i % 3)}s`,
            }}
          >
            <img src={image || "/placeholder.svg"} alt="" className="w-full h-full object-cover" />
          </div>
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a]/40 via-[#1a1a1a]/50 to-[#0a0a0a]/40" />

      <div className="absolute inset-0 opacity-40">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full animate-float ${
              i % 3 === 0 ? "bg-[#ff6b35]" : i % 3 === 1 ? "bg-[#ff8c5a]" : "bg-[#ffa07a]"
            }`}
            style={{
              width: `${Math.random() * 8 + 2}px`,
              height: `${Math.random() * 8 + 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${4 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative flex w-full h-full items-center justify-center gap-1 px-4">
        {letters.map((letter, index) => (
          <div
            key={index}
            className={`relative flex-1 h-full transition-all duration-1000 ease-out ${
              step >= index + 1
                ? "opacity-100 scale-100 blur-0 translate-y-0"
                : "opacity-0 scale-75 blur-sm translate-y-20"
            }`}
            style={{
              transitionDelay: `${index * 100}ms`,
            }}
          >
            <div className="relative w-full h-full flex items-center justify-center group">
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at center, #ff6b35 0%, transparent 70%)`,
                }}
              />

              <div
                className="relative w-full h-full flex items-center justify-center text-[28vw] sm:text-[26vw] md:text-[24vw] lg:text-[22vw] font-black leading-none select-none text-white"
                style={{
                  fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
                  fontWeight: 900,
                  letterSpacing: "-0.05em",
                  textShadow: "0 0 40px rgba(255, 107, 53, 0.5), 0 0 80px rgba(255, 107, 53, 0.3)",
                }}
              >
                {letter}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div
        className={`absolute bottom-16 md:bottom-20 left-1/2 -translate-x-1/2 transition-all duration-1000 ${
          step >= 5 ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-90"
        }`}
      >
        <div className="relative">
          <div className="absolute inset-0 blur-xl bg-[#ff6b35] opacity-50 animate-pulse" />
          <p className="relative text-[#ff6b35] text-lg md:text-2xl font-bold tracking-[0.3em] uppercase">
            Loading Memes
            <span className="inline-block animate-bounce ml-2">.</span>
            <span className="inline-block animate-bounce ml-1" style={{ animationDelay: "0.2s" }}>
              .
            </span>
            <span className="inline-block animate-bounce ml-1" style={{ animationDelay: "0.4s" }}>
              .
            </span>
          </p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#1a1a1a]">
        <div
          className="h-full bg-gradient-to-r from-[#ff6b35] to-[#ff8c5a] transition-all duration-300 ease-out"
          style={{
            width: `${(step / 5) * 100}%`,
          }}
        />
      </div>
    </div>
  )
}
