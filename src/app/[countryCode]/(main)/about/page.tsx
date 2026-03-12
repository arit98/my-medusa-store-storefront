import { Metadata } from "next"
import { Globe, Heart, ShieldCheck, Users } from "lucide-react"

export const metadata: Metadata = {
  title: "About Us | Boutique Store",
  description: "Learn more about our premium boutique store and our core values.",
}

const AboutPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white w-full">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden px-4">
        <div className="absolute top-0 right-1/4 w-1/2 h-full bg-blue-500/10 blur-[120px] md:blur-[150px] -z-10" />
        <div className="absolute bottom-0 left-1/4 w-1/2 h-full bg-purple-500/10 blur-[120px] md:blur-[150px] -z-10" />
        
        <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass bg-zinc-700/10 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] text-white/80 animate-fade-in-up">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            Our Story
          </div>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9]">
            Redefining <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">
              Retail
            </span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto font-medium">
            We are dedicated to crafting an unparalleled shopping experience, merging premium quality with avant-garde design to bring you the best in modern aesthetic.
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 w-full py-16 md:py-24 relative z-10">
        <div className="text-center mb-12 md:mb-20 space-y-4">
          <h3 className="text-blue-500 font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] text-[10px] md:text-xs">Core Principles</h3>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">Our Values</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {[
            {
              icon: <Heart className="text-pink-400" size={32} />,
              title: "Passion for Quality",
              desc: "Every item in our collection is meticulously vetted to ensure it meets our rigorous standards for durability, comfort, and aesthetics."
            },
            {
              icon: <Globe className="text-blue-400" size={32} />,
              title: "Global Reach",
              desc: "We believe that exceptional style knows no borders. Our logistics network ensures that our premium products can reach you anywhere."
            },
            {
              icon: <ShieldCheck className="text-purple-400" size={32} />,
              title: "Uncompromising Trust",
              desc: "Your satisfaction and security are our top priorities. Enjoy a seamless, transparent, and secure shopping experience."
            },
            {
              icon: <Users className="text-indigo-400" size={32} />,
              title: "Community Driven",
              desc: "We exist for our customers. Your feedback and style aspirations drive our continuous evolution and curation."
            }
          ].map((value, i) => (
            <div key={i} className="glass bg-zinc-700/30 p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] space-y-4 md:space-y-6 hover:bg-white/10 transition-all group">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-white/5 rounded-2xl md:rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform">
                {value.icon}
              </div>
              <h4 className="font-bold text-xl md:text-2xl uppercase tracking-tight">{value.title}</h4>
              <p className="text-zinc-400 text-sm md:text-base leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Image / CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 md:pb-32 mt-12 md:mt-16 relative">
        <div className="bg-zinc-900 rounded-[2rem] md:rounded-[4rem] p-8 md:p-16 flex flex-col items-center justify-center text-center space-y-8 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -mr-32 -mt-32" />
           <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -ml-32 -mb-32" />
           
           <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter relative z-10 w-full">
             Join the Journey
           </h2>
           <p className="text-zinc-400 text-base md:text-lg max-w-xl relative z-10 w-full">
             Discover our latest collections and be part of a community that values uncompromising quality and cutting-edge style.
           </p>
           <a href={`/store`} className="bg-white text-black px-10 py-5 rounded-full font-bold hover:bg-zinc-200 transition-all relative z-10 text-lg sm:w-auto w-full">
             Shop Now
           </a>
        </div>
      </section>
    </div>
  )
}

export default AboutPage