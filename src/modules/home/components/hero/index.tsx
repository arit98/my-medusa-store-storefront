import { ChevronRight } from "lucide-react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden w-full">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black z-10" />
        <img 
          src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=2070" 
          className="w-full h-full object-cover scale-110 animate-slow-zoom"
          alt="Hero Background"
        />
      </div>
      
      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto space-y-8 md:space-y-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] text-white/80 animate-fade-in-up bg-zinc-700/10">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
          New Season Collection
        </div>
        
        <h1 className="text-5xl sm:text-7xl md:text-9xl font-black tracking-tighter text-white uppercase leading-[0.9] animate-fade-in-up [animation-delay:200ms]">
          Redefine <br /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">
            Essentials
          </span>
        </h1>
        
        <p className="text-base sm:text-lg md:text-xl text-zinc-400 font-medium max-w-sm sm:max-w-md md:max-w-2xl mx-auto animate-fade-in-up [animation-delay:400ms] px-4">
          Experience the perfect blend of luxury and comfort with our premium collection, 
          expertly curated for the modern individual.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up [animation-delay:600ms] w-full px-4 sm:px-0">
          <LocalizedClientLink href="/store" className="btn-primary group !px-8 !py-4 md:!px-10 md:!py-5 text-base md:text-lg w-full sm:w-auto">
            Explore Collection 
            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform inline-block sm:block" />
          </LocalizedClientLink>
          <LocalizedClientLink href="/about" className="px-8 py-4 md:px-10 md:py-5 rounded-full glass text-white font-semibold bg-zinc-700/30 hover:bg-white/10 transition-all w-full sm:w-auto">
            Our Story
          </LocalizedClientLink>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 animate-bounce opacity-50">
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent to-white" />
      </div>
    </section>
  )
}

export default Hero
