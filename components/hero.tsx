"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * window.devicePixelRatio
      canvas.height = rect.height * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    let animationFrame: number
    let rotation = 0

    const animate = () => {
      const rect = canvas.getBoundingClientRect()
      ctx.clearRect(0, 0, rect.width, rect.height)

      ctx.save()
      ctx.translate(rect.width / 2, rect.height / 2)
      ctx.rotate(rotation)

      ctx.strokeStyle = "#FF8C00"
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.arc(0, 0, 30, 0, Math.PI * 2)
      ctx.stroke()

      ctx.restore()

      rotation += 0.02
      animationFrame = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <section className="relative bg-[#194647] overflow-hidden">
      <div className="relative overflow-hidden border-b-[0.7rem] border-[#FF8C00] py-8">
        <div className="flex whitespace-nowrap">
          <div className="animate-marquee flex pr-12">
            <div className="flex items-center title-xxl text-[#FF8C00] uppercase">
              Capture Your Memories
              <span className="mx-12">•</span>
            </div>
          </div>
          <div className="animate-marquee flex pr-12">
            <div className="flex items-center title-xxl text-[#FF8C00] uppercase">
              Capture Your Memories
              <span className="mx-12">•</span>
            </div>
          </div>
          <div className="animate-marquee flex pr-12">
            <div className="flex items-center title-xxl text-[#FF8C00] uppercase">
              Capture Your Memories
              <span className="mx-12">•</span>
            </div>
          </div>
        </div>
      </div>

      <div className="site-max py-24 md:py-32 relative z-10">
        <div className="flex justify-center mb-12">
          <Image
            src="/mems-logo.png"
            alt="Mems Logo"
            width={150}
            height={150}
            className="animate-scale-pulse rounded-full"
          />
        </div>

        <h1 className="title-xxl text-[#FF8C00] text-center mb-12 animate-fade-in-up">
          {"IT'S THE DAWN OF A "}
          <span className="relative inline-block">
            N
            <canvas
              ref={canvasRef}
              className="absolute -top-8 md:-top-12 -left-8 md:-left-12 w-[calc(100%+4rem)] h-[calc(100%+4rem)] md:w-[calc(100%+6rem)] md:h-[calc(100%+6rem)] pointer-events-none"
            />
          </span>
          {"EW ERA"}
        </h1>

        <div
          className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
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
      </div>

      <div className="relative overflow-hidden border-t-[0.7rem] border-[#FF8C00]">
        <div className="flex whitespace-nowrap bg-[#FF8C00]">
          <div className="animate-marquee-reverse flex pr-12">
            <div className="flex items-center py-6 title-l text-black uppercase">
              Powered by Creativity
              <div className="ml-8">
                <Image
                  src="/mems-logo.png"
                  alt=""
                  width={48}
                  height={48}
                  className="animate-rotate-slow rounded-full"
                />
              </div>
            </div>
          </div>
          <div className="animate-marquee-reverse flex pr-12">
            <div className="flex items-center py-6 title-l text-black uppercase">
              Powered by Creativity
              <div className="ml-8">
                <Image
                  src="/mems-logo.png"
                  alt=""
                  width={48}
                  height={48}
                  className="animate-rotate-slow rounded-full"
                />
              </div>
            </div>
          </div>
          <div className="animate-marquee-reverse flex pr-12">
            <div className="flex items-center py-6 title-l text-black uppercase">
              Powered by Creativity
              <div className="ml-8">
                <Image
                  src="/mems-logo.png"
                  alt=""
                  width={48}
                  height={48}
                  className="animate-rotate-slow rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
