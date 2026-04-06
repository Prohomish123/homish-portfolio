import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const skills = [
  { name: 'React', level: 90 },
  { name: 'JavaScript', level: 95 },
  { name: 'TypeScript', level: 80 },
  { name: 'Node.js', level: 85 },
  { name: 'HTML / CSS', level: 95 },
  { name: 'Tailwind CSS', level: 90 },
  { name: 'Three.js', level: 70 },
  { name: 'MongoDB', level: 75 },
]

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const animateEls = el.querySelectorAll('.animate-in')
    gsap.from(animateEls, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 75%',
        toggleActions: 'play none none none',
      },
    })

    const bars = el.querySelectorAll('.skill-bar-fill')
    bars.forEach((bar) => {
      const target = (bar as HTMLElement).dataset.level || '0'
      gsap.fromTo(
        bar,
        { width: '0%' },
        {
          width: `${target}%`,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        }
      )
    })
  }, [])

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative z-10 py-32 px-6 bg-black/50"
    >
      <div className="max-w-4xl mx-auto">
        <div className="animate-in mb-4">
          <span className="text-xs uppercase tracking-widest text-gray-500">02 / Skills</span>
        </div>
        <h2 className="animate-in text-4xl md:text-5xl font-bold tracking-tight mb-16">
          What I
          <br />
          <span className="text-gray-500">work with.</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-8">
          {skills.map((skill) => (
            <div key={skill.name} className="animate-in">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-300 uppercase tracking-wider">
                  {skill.name}
                </span>
                <span className="text-xs text-gray-500">{skill.level}%</span>
              </div>
              <div className="w-full h-px bg-white/10 relative">
                <div
                  className="skill-bar-fill h-full bg-white absolute top-0 left-0"
                  data-level={skill.level}
                  style={{ width: 0 }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
