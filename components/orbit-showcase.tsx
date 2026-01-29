"use client"

import { useEffect, useRef, useState } from "react"

export function OrbitShowcase() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const memoryCards = [
    { id: 1, image: "/colorful-mems-memories-collage-with-photos-and-mom.jpg", delay: 0 },
    { id: 2, image: "/memory-.jpg", delay: 0.5 },
    { id: 3, image: "/creative-mems-.jpg", delay: 1 },
    { id: 4, image: "/mems-art-.jpg", delay: 1.5 }, // Updated to use new memory scrapbook image
    { id: 5, image: "/design-magazine-feature.jpg", delay: 2 },
    { id: 6, image: "/creative-video-thumbnail.jpg", delay: 2.5 },
    { id: 7, image: "/user-stories.jpg", delay: 3 },
    { id: 8, image: "/behind-scenes.jpg", delay: 3.5 },
  ]

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#194647] text-white py-24 md:py-32 lg:py-40 overflow-hidden min-h-screen flex items-center justify-center"
    >
      <div className="absolute inset-0 flex items-center justify-center">
        {memoryCards.map((card, index) => {
          const angle = (index / memoryCards.length) * 360
          const radius = 45
          return (
            <div
              key={card.id}
              className={`absolute transition-all duration-1000 ${
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"
              }`}
              style={{
                left: `calc(50% + ${Math.cos((angle * Math.PI) / 180) * radius}% - 80px)`,
                top: `calc(50% + ${Math.sin((angle * Math.PI) / 180) * radius}% - 80px)`,
                transitionDelay: `${card.delay}s`,
                animation: isVisible ? `orbit-float ${8 + index}s ease-in-out ${index * 0.5}s infinite` : "none",
              }}
            >
              <div
                className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-3xl overflow-hidden shadow-2xl transform hover:scale-110 hover:rotate-6 transition-all duration-500 cursor-pointer"
                style={{
                  transform: `perspective(1000px) rotateY(${index * 5}deg) rotateX(${index * 3}deg)`,
                }}
              >
                <img
                  src={card.image || "/placeholder.svg"}
                  alt={`Memory ${card.id}`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )
        })}
      </div>

      <div
        className={`relative z-10 text-center px-6 transition-all duration-1000 delay-500 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase mb-4 md:mb-6">
          World's <span className="text-[#FF8C00]">most</span> versatile
        </h2>
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase mb-6 md:mb-8">memory platform</h2>
        <p className="text-gray-400 text-lg md:text-xl mb-8 md:mb-12 max-w-2xl mx-auto">
          Community made memories live here.
        </p>
        <a
          href="#"
          className="inline-flex items-center justify-center px-8 md:px-12 py-4 md:py-5 bg-[#FF8C00] text-black font-black text-lg md:text-xl uppercase rounded-2xl hover:bg-[#FF8C00]/90 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-[#FF8C00]/50"
        >
          Explore Memories
        </a>
      </div>
    </section>
  )
}
