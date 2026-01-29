"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export function Intro() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
    }, 4000)

    return () => clearTimeout(timer)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 z-[9999] bg-black pointer-events-none overflow-hidden animate-intro-fade">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-full max-w-[1651px] mx-auto px-6">
          <div className="relative w-full bg-[#111] overflow-hidden rounded-3xl">
            <div className="pt-[31%]" />
            <div className="absolute inset-y-0 -inset-x-[5%]">
              <Image
                src="/colorful-mems-memories-collage-with-photos-and-mom.jpg"
                alt="Mems Intro"
                fill
                className="object-cover opacity-80"
                priority
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center animate-intro-reveal">
              <div className="flex flex-col items-center gap-8">
                <Image
                  src="/mems-logo.png"
                  alt="Mems Logo"
                  width={200}
                  height={200}
                  className="animate-rotate-slow rounded-full"
                  priority
                />
                <svg
                  viewBox="0 0 1651 513"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-auto px-12 md:px-24"
                >
                  <text
                    x="50%"
                    y="50%"
                    dominantBaseline="middle"
                    textAnchor="middle"
                    className="fill-[#FF8C00] font-black text-[200px] md:text-[400px]"
                    style={{ fontSize: "clamp(100px, 20vw, 400px)" }}
                  >
                    MEMS
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
