"use client"

import Image from "next/image"

export function Story() {
  return (
    <section className="relative bg-white">
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-5">
        <Image
          src="/mems-logo.png"
          alt=""
          width={400}
          height={400}
          className="absolute -top-20 -right-20 animate-rotate-slow"
        />
        <Image
          src="/mems-logo.png"
          alt=""
          width={350}
          height={350}
          className="absolute top-1/2 -left-20 animate-rotate-slow"
          style={{ animationDirection: "reverse" }}
        />
      </div>

      {/* Story header */}
      <div className="site-max py-20 md:py-32 relative z-10">
        <h2 className="title-xxl text-center mb-8 animate-fade-in-up">
          <span className="block">I have identified</span>
          <span className="block">the strongholds</span>
        </h2>
      </div>

      {/* Parallax film strip gallery */}
      <div className="overflow-hidden pb-12 md:pb-20 pt-12 md:pt-20">
        <div className="rotate-[2.5deg]">
          <div className="flex gap-2 md:gap-8 animate-parallax">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex gap-2 md:gap-8">
                <div className="relative bg-[#194647] py-3 md:py-8 px-2 md:px-6 rounded-l-2xl md:rounded-l-3xl flex items-center">
                  <div className="w-4 md:w-8 h-full bg-[#FF8C00] rounded" />
                </div>
                <div className="relative min-w-[250px] md:min-w-[700px] max-w-[250px] md:max-w-[700px] bg-[#194647] py-3 md:py-8 pr-2 md:pr-8 group">
                  <div className="relative overflow-hidden rounded-2xl md:rounded-3xl transform transition-transform duration-500 group-hover:scale-105">
                    <div className="pt-[65%]" />
                    <img
                      src={`/memory-.jpg?height=700&width=700&query=memory-${i}`}
                      alt={`Memory ${i}`}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Story content */}
      <div className="site-max py-20 md:py-32 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h3 className="title-l mb-8 text-center animate-fade-in-up">The Story of Mems</h3>
          <p className="title-m text-center leading-relaxed mb-8 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            In a world where moments fade, we created a sanctuary for memories.
          </p>
          <p
            className="text-xl md:text-2xl text-center text-muted-foreground leading-relaxed animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            Every photo tells a story. Every memory deserves to be preserved beautifully. Mems is your canvas for
            creating stunning visual narratives that capture the essence of your most precious moments.
          </p>
        </div>
      </div>
    </section>
  )
}
