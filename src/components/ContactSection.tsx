import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Mail, Github, ArrowUpRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const animateEls = el.querySelectorAll('.animate-in')
    gsap.from(animateEls, {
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
      id="contact"
      ref={sectionRef}
      className="relative z-10 py-32 px-6"
    >
      <div className="max-w-4xl mx-auto">
        <div className="animate-in mb-4">
          <span className="text-xs uppercase tracking-widest text-gray-500">04 / Contact</span>
        </div>
        <h2 className="animate-in text-4xl md:text-5xl font-bold tracking-tight mb-8">
          Let's work
          <br />
          <span className="text-gray-500">together.</span>
        </h2>
        <p className="animate-in text-gray-400 text-lg mb-12 max-w-xl">
          Have a project in mind or just want to chat? Feel free to reach out.
          I'm always open to new opportunities and collaborations.
        </p>

        <div className="animate-in flex flex-col sm:flex-row gap-4 mb-20">
          <a
            href="mailto:homishsingh19@gmail.com"
            className="group flex items-center gap-3 px-8 py-4 border border-white/10 hover:border-white/30 transition-all duration-500"
          >
            <Mail size={18} className="text-gray-400 group-hover:text-white transition-colors duration-300" />
            <span className="text-sm text-gray-300 group-hover:text-white transition-colors duration-300 tracking-wide">
              homishsingh19@gmail.com
            </span>
            <ArrowUpRight size={14} className="text-gray-500 group-hover:text-white transition-all duration-300 ml-auto group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="https://github.com/Prohomish123"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-8 py-4 border border-white/10 hover:border-white/30 transition-all duration-500"
          >
            <Github size={18} className="text-gray-400 group-hover:text-white transition-colors duration-300" />
            <span className="text-sm text-gray-300 group-hover:text-white transition-colors duration-300 tracking-wide">
              Prohomish123
            </span>
            <ArrowUpRight size={14} className="text-gray-500 group-hover:text-white transition-all duration-300 ml-auto group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="animate-in border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-600 tracking-wider uppercase">
            Designed & Built by Homish Singh
          </p>
          <p className="text-xs text-gray-600 tracking-wider">
            &copy; {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </section>
  )
}
