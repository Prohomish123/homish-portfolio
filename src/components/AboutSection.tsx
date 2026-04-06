import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const children = el.querySelectorAll('.animate-in')
    gsap.from(children, {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 75%',
        toggleActions: 'play none none none',
      },
    })
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 py-32 px-6"
    >
      <div className="max-w-4xl mx-auto">
        <div className="animate-in mb-4">
          <span className="text-xs uppercase tracking-widest text-gray-500">01 / About</span>
        </div>
        <h2 className="animate-in text-4xl md:text-5xl font-bold tracking-tight mb-12">
          Building things that
          <br />
          <span className="text-gray-500">matter.</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="animate-in">
            <p className="text-gray-400 leading-relaxed text-lg">
              I'm a passionate developer who loves turning ideas into elegant,
              functional digital products. With a focus on clean code and thoughtful
              design, I build web applications that are both beautiful and performant.
            </p>
          </div>
          <div className="animate-in">
            <p className="text-gray-400 leading-relaxed text-lg">
              When I'm not coding, you'll find me exploring new technologies,
              contributing to open source, and constantly pushing the boundaries
              of what's possible on the web.
            </p>
          </div>
        </div>

        <div className="animate-in mt-16 grid grid-cols-3 gap-8 border-t border-white/10 pt-12">
          <div>
            <div className="text-3xl font-bold text-white mb-1">10+</div>
            <div className="text-sm text-gray-500 uppercase tracking-wider">Projects</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-1">5+</div>
            <div className="text-sm text-gray-500 uppercase tracking-wider">Technologies</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-1">100%</div>
            <div className="text-sm text-gray-500 uppercase tracking-wider">Passion</div>
          </div>
        </div>
      </div>
    </section>
  )
}
