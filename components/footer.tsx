"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

export function Footer() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (video) {
      video.play().catch(() => {
        // Autoplay failed, that's okay
      })
    }
  }, [])

  return (
    <footer className="relative bg-[#194647] overflow-hidden">
      {/* Video background */}
      <div className="relative overflow-hidden h-32 md:h-48 -mt-1">
        <video
          ref={videoRef}
          className="w-full h-full object-cover opacity-30"
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/placeholder.svg?key=video" type="video/mp4" />
        </video>
      </div>

      {/* Footer content */}
      <div className="site-max relative bg-[#194647] z-10">
        <div className="flex flex-col items-center gap-6 mb-8 pt-8">
          <Image
            src="/mems-logo.png"
            alt="Mems Logo"
            width={120}
            height={120}
            className="animate-glow-pulse rounded-full"
          />
          <h3 className="title-xxl text-[#FF8C00] text-center animate-fade-in-up">
            {"It's the dawn of a "}
            <span className="relative inline-block animate-wiggle">new</span>
            {" era"}
          </h3>
        </div>

        {/* Social links */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 py-8 md:py-12">
          <a
            href="#"
            className="group relative inline-flex rounded-2xl md:rounded-3xl overflow-hidden transform transition-all duration-300 hover:scale-110 hover:rotate-2"
          >
            <div className="relative flex items-center justify-center h-16 md:h-20 px-8 md:px-12 bg-white text-black border-[0.5rem] md:border-[0.7rem] border-[#FF8C00] z-10 transition-all duration-300 group-hover:bg-[#FF8C00] group-hover:text-white">
              <span className="uppercase font-black text-lg md:text-xl flex items-center gap-4">
                Follow us
                <svg viewBox="0 0 31 29" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-6 md:h-8 w-auto">
                  <path
                    d="M0.356211 0.15918L11.9403 15.9382L0.283203 28.7673H2.90695L13.113 17.535L21.3588 28.7673H30.2869L18.0508 12.1009L28.9013 0.15918H26.2775L16.8786 10.5036L9.28432 0.15918H0.356211ZM4.21455 2.12784H8.31608L26.4281 26.7987H22.3265L4.21455 2.12784Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
            </div>
          </a>

          <a
            href="#"
            className="group relative inline-flex rounded-2xl md:rounded-3xl overflow-hidden transform transition-all duration-300 hover:scale-110 hover:-rotate-2"
          >
            <div className="relative flex items-center justify-center h-16 md:h-20 px-8 md:px-12 bg-white text-black border-[0.5rem] md:border-[0.7rem] border-[#FF8C00] z-10 transition-all duration-300 group-hover:bg-[#FF8C00] group-hover:text-white">
              <span className="uppercase font-black text-lg md:text-xl flex items-center gap-4">
                Join us
                <svg viewBox="0 0 38 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-6 md:h-8 w-auto">
                  <path
                    d="M1.38121 14.5743C5.12359 12.4785 9.32147 10.7073 13.2221 8.93614C19.9584 6.04952 26.6947 3.19122 33.5379 0.548597C34.8744 0.0867375 37.2525 -0.351157 37.4941 1.66403C37.3615 4.49619 36.8526 7.32835 36.4783 10.1322C35.5695 16.3411 34.5002 22.524 33.4566 28.7046C33.108 30.7742 30.5696 31.8374 28.9401 30.5019C25.0373 27.8332 21.1346 25.1644 17.2853 22.4412C16.03 21.134 17.204 19.2561 18.3288 18.328C21.5366 15.1146 24.9304 12.363 27.9799 8.98625C28.8096 6.97106 26.376 8.65946 25.5741 9.17578C21.1902 12.2541 16.9132 15.522 12.2619 18.2452C9.90956 19.5785 7.1295 18.4348 4.77715 17.7006C2.66431 16.8291 -0.436521 15.9316 1.38121 14.57V14.5743Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
            </div>
          </a>
        </div>

        {/* Bottom section */}
        <div className="border-t-[0.5rem] md:border-t-[0.7rem] border-[#FF8C00] py-6 md:py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Image src="/mems-logo.png" alt="Mems" width={48} height={48} className="rounded-full" />
              <span className="text-2xl md:text-3xl font-black text-white">MEMS</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 text-white/60">
              <a href="#" className="hover:text-[#FF8C00] transition-colors text-sm md:text-base">
                About
              </a>
              <a href="#" className="hover:text-[#FF8C00] transition-colors text-sm md:text-base">
                Features
              </a>
              <a href="#" className="hover:text-[#FF8C00] transition-colors text-sm md:text-base">
                Contact
              </a>
            </div>

            <p className="text-white/60 text-sm md:text-base">© 2025 Mems. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
