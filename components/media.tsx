"use client"

import { useState, useEffect, useRef } from "react"

export function Media() {
  const [currentIndex, setCurrentIndex] = useState(0)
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

  const mediaItems = [
    {
      title: "MEMS FEATURED IN DESIGN MAGAZINE",
      date: "01.15.25",
      image: "/design-magazine-feature.jpg",
      type: "article",
      description: "Discover how Mems is revolutionizing digital memories",
    },
    {
      title: "CREATIVE SHOWCASE",
      date: "01.10.25",
      image: "/creative-video-thumbnail.jpg",
      type: "video",
      description: "Watch our latest creative projects come to life",
    },
    {
      title: "USER STORIES COLLECTION",
      date: "01.05.25",
      image: "/user-stories.jpg",
      type: "article",
      description: "Real stories from our amazing community",
    },
    {
      title: "BEHIND THE SCENES",
      date: "12.28.24",
      image: "/behind-scenes.jpg",
      type: "video",
      description: "An exclusive look at how we create magic",
    },
  ]

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? mediaItems.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === mediaItems.length - 1 ? 0 : prev + 1))
  }

  return (
    <section ref={sectionRef} className="relative bg-[#194647] text-white py-16 md:py-24 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#FF8C00] rounded-full opacity-10 blur-3xl animate-float" />
        <div className="absolute bottom-40 right-20 w-40 h-40 bg-[#FF8C00] rounded-full opacity-10 blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-[#FF8C00] rounded-full opacity-10 blur-3xl animate-pulse" />
      </div>

      <div className="site-max relative z-10">
        <h2 className="title-xxl text-[#FF8C00] uppercase text-center mb-16 md:mb-20 animate-fade-in-up">Media</h2>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-12">
          {mediaItems.map((item, index) => (
            <article
              key={index}
              className={`flex flex-col transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden group cursor-pointer">
                <div className="pt-[70%]" />
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-75"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 md:p-8">
                  <p className="text-white text-sm md:text-base mb-2">{item.date}</p>
                  <p className="text-white/90 text-base md:text-lg">{item.description}</p>
                </div>

                {item.type === "video" && (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FF8C00] h-16 md:h-20 w-16 md:w-20 flex items-center justify-center rounded-full transition-all duration-300 group-hover:scale-110 group-hover:rotate-90">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-8 md:h-10 w-auto text-white ml-1"
                    >
                      <path d="M8 5v14l11-7z" fill="currentColor" />
                    </svg>
                  </div>
                )}
              </div>
              <h3 className="uppercase mt-6 md:mt-8 text-xl md:text-3xl font-black text-white group-hover:text-[#FF8C00] transition-colors duration-300">
                {item.title}
              </h3>
            </article>
          ))}
        </div>

        <div className="relative mt-12 md:mt-16">
          <hr className="border-t-[0.5rem] md:border-t-[0.7rem] border-[#FF8C00]" />
          <div className="flex gap-8 md:gap-12 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <button
              onClick={handlePrev}
              aria-label="Previous"
              className="relative bg-[#194647] p-4 md:p-6 rounded-xl hover:bg-[#FF8C00] transition-all duration-300 border-2 border-[#FF8C00] hover:scale-110 hover:rotate-12"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 md:h-8 w-auto text-[#FF8C00]"
              >
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="3" />
              </svg>
            </button>
            <button
              onClick={handleNext}
              aria-label="Next"
              className="relative bg-[#194647] p-4 md:p-6 rounded-xl hover:bg-[#FF8C00] transition-all duration-300 border-2 border-[#FF8C00] hover:scale-110 hover:-rotate-12"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 md:h-8 w-auto text-[#FF8C00]"
              >
                <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="3" />
              </svg>
            </button>
          </div>
        </div>

        {/* View all button */}
        <div className="flex justify-center mt-12 md:mt-16">
          <a
            href="#"
            className="group relative inline-flex rounded-2xl md:rounded-3xl overflow-hidden transform transition-all duration-300 hover:scale-105 hover:-rotate-1"
          >
            <div className="relative flex items-center justify-center h-16 md:h-20 px-8 md:px-12 bg-white text-black border-[0.5rem] md:border-[0.7rem] border-[#FF8C00] z-10 transition-all duration-300 group-hover:bg-[#FF8C00] group-hover:text-white">
              <span className="uppercase font-black text-lg md:text-xl">Check out all media</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
