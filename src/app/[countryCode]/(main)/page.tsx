import { Metadata } from "next"

import FeaturedProducts from "@modules/home/components/featured-products"
import Hero from "@modules/home/components/hero"
import { listCollections } from "@lib/data/collections"
import { getRegion } from "@lib/data/regions"
import { ShoppingBag, ArrowRight, Star } from "lucide-react"

export const metadata: Metadata = {
  title: "Medusa Next.js Starter Template",
  description:
    "A performant frontend ecommerce starter template with Next.js 15 and Medusa.",
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params

  const { countryCode } = params

  const region = await getRegion(countryCode)

  const { collections } = await listCollections({
    fields: "id, handle, title",
  })

  if (!collections || !region) {
    return null
  }

  return (
    <div className="flex flex-col">
      <Hero />

      {/* Featured Products Section */}
      <section className="max-w-7xl mx-auto px-6 w-full space-y-16">
        <ul className="flex flex-col gap-x-6">
          <FeaturedProducts collections={collections} region={region} />
        </ul>
      </section>

      {/* Brand Ethos */}
      <section className="bg-black text-white py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-500/10 blur-[150px] -z-0" />
        <div className="absolute bottom-0 left-0 w-1/4 h-full bg-purple-500/10 blur-[150px] -z-0" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20 space-y-4">
            <h3 className="text-blue-500 font-bold uppercase tracking-[0.3em] text-xs">The Boutique Difference</h3>
            <h2 className="text-5xl font-black uppercase tracking-tighter">Crafted Excellence</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: <ShoppingBag className="text-blue-400" size={32} />,
                title: "Premium Quality",
                desc: "Every piece is crafted with the finest materials to ensure lasting comfort and style."
              },
              {
                icon: <Star className="text-purple-400" size={32} />,
                title: "Curated Style",
                desc: "Design-led collections that transcend seasons and redefine your everyday essentials."
              },
              {
                icon: <ArrowRight className="text-pink-400" size={32} />,
                title: "Global Shipping",
                desc: "Experience our boutique from anywhere in the world with reliable international delivery."
              }
            ].map((feature, i) => (
              <div key={i} className="glass p-10 rounded-[3rem] space-y-6 text-center bg-zinc-700/30 hover:bg-white/10 transition-all group">
                <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h4 className="font-bold text-2xl uppercase tracking-tight">{feature.title}</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 md:pb-32 mt-16 md:mt-24">
        <div className="bg-zinc-100 rounded-[2rem] md:rounded-[4rem] p-8 md:p-16 lg:p-24 flex flex-col lg:flex-row items-center justify-between gap-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-48 md:w-64 h-48 md:h-64 bg-blue-500/5 rounded-full blur-3xl -mr-24 md:-mr-32 -mt-24 md:-mt-32" />
          <div className="space-y-4 md:space-y-6 max-w-xl z-10 text-center lg:text-left w-full">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none">Join the <br className="hidden lg:block" /> inner circle</h2>
            <p className="text-zinc-500 text-base md:text-lg max-w-sm mx-auto lg:mx-0">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <div className="flex flex-col sm:flex-row gap-3 pt-4 md:pt-0">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 md:px-8 py-4 md:py-5 rounded-full border border-zinc-200 focus:ring-2 focus:ring-blue-500 outline-none text-black bg-white w-full"
              />
              <button className="bg-black text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-bold hover:bg-zinc-800 transition-all w-full sm:w-auto">
                Join
              </button>
            </div>
          </div>
          <div className="hidden lg:block w-72 h-72 rounded-[3.5rem] overflow-hidden rotate-6 hover:rotate-0 transition-transform duration-700 shadow-2xl relative z-10 shrink-0">
            <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000" className="w-full h-full object-cover" alt="Newsletter" />
          </div>
        </div>
      </section>
    </div>
  )
}
