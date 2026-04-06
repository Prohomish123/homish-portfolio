import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ExternalLink, Github } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    title: 'oneCart E-Commerce',
    description: 'A full-featured e-commerce platform with cart management, product browsing, and seamless checkout experience.',
    tech: ['React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/Prohomish123/oneCart-ecommerce',
  },
  {
    title: 'Shivam Stationers',
    description: 'A digital solution for managing stationary shop data, inventory tracking, and advertisement purposes.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/Prohomish123/shivam-stationers',
  },
  {
    title: 'Synthara AI Assistant',
    description: 'A virtual AI-powered assistant with natural language processing and interactive conversational UI.',
    tech: ['JavaScript', 'AI/ML', 'API'],
    github: 'https://github.com/Prohomish123/Synthara-Virtual-Ai-Assistant-',
  },
  {
    title: 'LMS Platform',
    description: 'Full-stack Learning Management System with separate frontend and backend for educational content delivery.',
    tech: ['React', 'Node.js', 'Express'],
    github: 'https://github.com/Prohomish123/lms-frontend',
  },
]

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const cards = el.querySelectorAll('.project-card')
    cards.forEach((card, i) => {
      gsap.from(card, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      })
    })

    const header = el.querySelectorAll('.animate-in')
    gsap.from(header, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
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
      id="projects"
      ref={sectionRef}
      className="relative z-10 py-32 px-6"
    >
      <div className="max-w-5xl mx-auto">
        <div className="animate-in mb-4">
          <span className="text-xs uppercase tracking-widest text-gray-500">03 / Projects</span>
        </div>
        <h2 className="animate-in text-4xl md:text-5xl font-bold tracking-tight mb-16">
          Selected
          <br />
          <span className="text-gray-500">work.</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="project-card group border border-white/5 p-8 hover:border-white/20 transition-all duration-500 bg-black/30 backdrop-blur-sm"
            >
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-xl font-semibold text-white group-hover:text-gray-200 transition-colors duration-300">
                  {project.title}
                </h3>
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-white transition-colors duration-300"
                  >
                    <Github size={18} />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-white transition-colors duration-300"
                  >
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {project.description}
              </p>
              <div className="flex gap-2 flex-wrap">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1 border border-white/10 text-gray-400 tracking-wider uppercase"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
