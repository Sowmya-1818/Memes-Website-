import { Hero } from "@/components/hero"
import { Story } from "@/components/story"
import { Tokenomics } from "@/components/tokenomics"
import { Ecosystem } from "@/components/ecosystem"
import { Gallery } from "@/components/gallery"
import { Media } from "@/components/media"
import { OrbitShowcase } from "@/components/orbit-showcase"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="relative w-full">
      <Hero />
      <Story />
      <Tokenomics />
      <Ecosystem />
      <Gallery />
      <Media />
      <OrbitShowcase />
      <Footer />
    </main>
  )
}
