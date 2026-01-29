export function Ecosystem() {
  const links = [
    { name: "Instagram", icon: "📸" },
    { name: "Facebook", icon: "👥" },
    { name: "Twitter", icon: "🐦" },
    { name: "Pinterest", icon: "📌" },
    { name: "TikTok", icon: "🎵" },
    { name: "YouTube", icon: "▶️" },
  ]

  return (
    <section className="relative bg-[#FF8C00] py-20 md:py-32">
      <div className="site-max">
        {/* Ecosystem header */}
        <div className="relative mb-12 md:mb-20">
          <div className="relative overflow-hidden rounded-3xl md:rounded-[4rem] bg-white border-[0.7rem] md:border-[1rem] border-black">
            <div className="py-8 md:py-16 px-8 md:px-16">
              <h2 className="title-xxl text-center text-black">Ecosystem</h2>
            </div>
          </div>
        </div>

        {/* Links grid */}
        <div className="px-4 md:px-8">
          <ul className="flex flex-col bg-white overflow-hidden rounded-2xl md:rounded-3xl border-[0.5rem] md:border-[0.7rem] border-black">
            {links.map((link, index) => (
              <li key={link.name} className={index !== links.length - 1 ? "border-b border-black" : ""}>
                <a
                  href="#"
                  className="group block py-6 md:py-8 px-8 md:px-12 transition-opacity duration-500 hover:opacity-50"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xl md:text-2xl font-bold">{link.name}</span>
                    <span className="text-3xl md:text-4xl">{link.icon}</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
