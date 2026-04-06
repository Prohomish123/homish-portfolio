import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function HeroSection() {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.8 })

    tl.from(headingRef.current, {
      y: 60,
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out',
    })
      .from(
        subRef.current,
        {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
        },
        '-=0.6'
      )
      .from(
        ctaRef.current,
        {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
        },
        '-=0.4'
      )
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6"
    >
      <div className="relative z-10 text-center max-w-3xl">
        <h1
          ref={headingRef}
          className="text-6xl md:text-8xl font-bold tracking-tighter leading-none mb-6"
        >
          <span className="text-white">Homish</span>
          <br />
          <span className="text-gray-500">Singh</span>
        </h1>
        <p
          ref={subRef}
          className="text-lg md:text-xl text-gray-400 mb-10 tracking-wide leading-relaxed"
        >
          Full-Stack Developer crafting minimal, powerful digital experiences.
        </p>
        <div ref={ctaRef} className="flex gap-4 justify-center">
          <a
            href="#projects"
            className="px-8 py-3 border border-white/20 text-white text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-500"
          >
            View Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3 bg-white text-black text-sm uppercase tracking-widest hover:bg-gray-200 transition-all duration-500"
          >
            Get in Touch
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
        <div className="w-5 h-8 border-2 border-white/20 rounded-full flex justify-center">
          <div className="w-1 h-2 bg-white/40 rounded-full mt-1 animate-bounce" />
        </div>
      </div>
    </section>
  )
}
