"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"

export function FlowingContent() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = sectionRef.current?.querySelectorAll(".fade-in-element")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-20 bg-background overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="relative">
          {/* Top Row - Meme Images */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 fade-in-element opacity-0 transition-all duration-700">
            <div className="relative h-[280px] rounded-3xl overflow-hidden group">
              <Image
                src="/meme-6.png"
                alt="Leonardo DiCaprio meme"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
            </div>
            <div className="relative h-[280px] rounded-3xl overflow-hidden group">
              <Image
                src="/meme-8.png"
                alt="Troll face meme"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
            </div>
            <div className="relative h-[280px] rounded-3xl overflow-hidden group">
              <Image
                src="/meme-9.png"
                alt="Meme faces collage"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
            </div>
          </div>

          {/* Middle Section - Large White Space with Content */}
          <div className="relative my-16 py-20 bg-white rounded-3xl shadow-2xl fade-in-element opacity-0 transition-all duration-700 delay-200 border-8 border-primary">
            {/* Curved Orange Dividers */}
            <div className="absolute -top-8 left-0 right-0">
              <svg viewBox="0 0 1200 80" className="w-full h-auto" preserveAspectRatio="none">
                <path d="M0,40 Q300,0 600,40 T1200,40 L1200,80 L0,80 Z" fill="white" className="drop-shadow-lg" />
                <path
                  d="M0,40 Q300,0 600,40 T1200,40"
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="6"
                  className="drop-shadow-md"
                />
              </svg>
            </div>
            <div className="absolute -bottom-8 left-0 right-0">
              <svg viewBox="0 0 1200 80" className="w-full h-auto" preserveAspectRatio="none">
                <path d="M0,0 L1200,0 L1200,40 Q900,80 600,40 T0,40 Z" fill="white" className="drop-shadow-lg" />
                <path
                  d="M0,40 Q300,80 600,40 T1200,40"
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="6"
                  className="drop-shadow-md"
                />
              </svg>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-8 md:px-16">
              <h2 className="text-5xl md:text-7xl font-black mb-6">
                <span className="text-gray-900">UNLEASH YOUR </span>
                <span className="text-primary">CREATIVITY</span>
              </h2>
              <p className="text-2xl md:text-4xl font-bold text-gray-800 leading-relaxed max-w-5xl mx-auto mb-8">
                WHERE IMAGINATION MEETS HUMOR
              </p>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-4xl mx-auto mb-6">
                Transform your ideas into viral sensations. Create, share, and laugh with millions of meme enthusiasts
                worldwide. Your next masterpiece is just a click away.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="px-6 py-3 bg-primary text-white rounded-full font-bold text-lg hover:bg-primary/90 transition-colors cursor-pointer">
                  Start Creating
                </div>
                <div className="px-6 py-3 bg-gray-900 text-white rounded-full font-bold text-lg hover:bg-gray-800 transition-colors cursor-pointer">
                  Explore Templates
                </div>
              </div>
              <div className="mt-12 flex flex-wrap justify-center gap-6">
                <div className="px-8 py-4 bg-primary/10 rounded-full border-2 border-primary">
                  <span className="text-2xl font-bold text-primary">10K+</span>
                  <span className="ml-2 text-gray-700 font-semibold">Memes</span>
                </div>
                <div className="px-8 py-4 bg-primary/10 rounded-full border-2 border-primary">
                  <span className="text-2xl font-bold text-primary">5K+</span>
                  <span className="ml-2 text-gray-700 font-semibold">Creators</span>
                </div>
                <div className="px-8 py-4 bg-primary/10 rounded-full border-2 border-primary">
                  <span className="text-2xl font-bold text-primary">100K+</span>
                  <span className="ml-2 text-gray-700 font-semibold">Laughs</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row - Meme Images */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 fade-in-element opacity-0 transition-all duration-700 delay-700">
            <div className="relative h-[280px] rounded-3xl overflow-hidden group">
              <Image
                src="/meme-suits-walking.png"
                alt="Meme faces in suits walking"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
            </div>
            <div className="relative h-[280px] rounded-3xl overflow-hidden group">
              <Image
                src="/memes-suits-starry.png"
                alt="Memes in suits with stars"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
            </div>
            <div className="relative h-[280px] rounded-3xl overflow-hidden group">
              <Image
                src="/meme-collage.png"
                alt="Classic meme faces"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>
    </section>
  )
}
