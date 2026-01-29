"use client"

import Image from "next/image"

export function Gallery() {
  return (
    <section className="relative bg-white py-20 md:py-32">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-5">
        <Image src="/mems-logo.png" alt="" width={600} height={600} className="animate-zoom-in-out" />
      </div>

      <div className="site-max mb-12 md:mb-20 relative z-10">
        <h2 className="title-l text-center mb-6 animate-fade-in-up">
          {"one day i'll wake up from this ordinary world."}
        </h2>
        <a
          href="#"
          className="group relative inline-flex rounded-2xl md:rounded-3xl overflow-hidden mx-auto block w-fit transform transition-all duration-300 hover:scale-110 animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          <div className="relative flex items-center justify-center h-16 md:h-20 px-8 md:px-12 bg-white text-black border-[0.5rem] md:border-[0.7rem] border-black z-10 transition-all duration-300 group-hover:bg-[#FF8C00] group-hover:text-white group-hover:border-[#FF8C00]">
            <span className="uppercase font-black text-lg md:text-xl">Visit the Creative Universe</span>
          </div>
        </a>
      </div>

      {/* First parallax row - rotated */}
      <div className="relative -mx-32 md:-mx-64 mt-12 md:mt-24 rotate-[2deg] overflow-hidden">
        <div className="flex gap-2 md:gap-8 py-3 md:py-8 bg-[#194647] animate-parallax">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="min-w-[250px] md:min-w-[650px] max-w-[250px] md:max-w-[650px] relative overflow-hidden rounded-2xl md:rounded-3xl group"
            >
              <div className="relative transform transition-transform duration-500 group-hover:scale-110">
                <div className="pt-[70%]" />
                <img
                  src={`/creative-mems-.jpg?height=900&width=900&query=creative-mems-${i}`}
                  alt={`Gallery ${i}`}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Second parallax row - reverse rotation */}
      <div className="relative -mx-32 md:-mx-64 mt-12 md:mt-24 -rotate-[2.5deg] overflow-hidden">
        <div
          className="flex gap-2 md:gap-8 py-3 md:py-8 bg-[#194647]"
          style={{ animation: "parallax-scroll 50s linear infinite reverse" }}
        >
          {[7, 8, 9, 10, 11, 12].map((i) => (
            <div
              key={i}
              className="min-w-[200px] md:min-w-[450px] max-w-[200px] md:max-w-[450px] relative overflow-hidden rounded-2xl md:rounded-3xl group"
            >
              <div className="relative transform transition-transform duration-500 group-hover:scale-110">
                <div className="pt-[100%]" />
                <img
                  src={`/mems-art-.jpg?height=900&width=900&query=memory-scrapbook-${i}`}
                  alt={`Gallery ${i}`}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
