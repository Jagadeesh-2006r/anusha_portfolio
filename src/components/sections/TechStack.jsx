import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from '../ui/SectionWrapper'
import SectionHeader from '../ui/SectionHeader'

const skillGroups = [
  {
    category: 'Languages',
    color: 'from-surface-700 to-surface-600',
    border: 'border-white/5',
    text: 'text-silver-300',
    skills: ['C', 'C++', 'Javascript', 'Java', 'HTML', 'CSS', 'Python'],
  },
  {
    category: 'Technologies/Frameworks',
    color: 'from-surface-700 to-surface-600',
    border: 'border-white/5',
    text: 'text-silver-300',
    skills: ['Spring-Boot', 'MERN Stack'],
  },
  {
    category: 'Database',
    color: 'from-surface-700 to-surface-600',
    border: 'border-white/5',
    text: 'text-silver-300',
    skills: ['SQL', 'Mongodb'],
  },
  {
    category: 'Tools',
    color: 'from-surface-700 to-surface-600',
    border: 'border-white/5',
    text: 'text-silver-300',
    skills: ['Git', 'GitHub', 'Postman', 'Excel', 'MySQL Workbench', 'Canva', 'PowerPoint', 'Thunder Client', 'AWS'],
  },
  {
    category: 'Core Concepts',
    color: 'from-surface-700 to-surface-600',
    border: 'border-white/5',
    text: 'text-silver-300',
    skills: ['DSA', 'OOPS', 'DBMS', 'DAA', 'DCN'],
  },
]

export default function TechStack() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <SectionWrapper id="skills">
      <SectionHeader title="Tech Stack" subtitle="Technologies and tools I work with." />
      <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillGroups.map((group, gi) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: gi * 0.1 }}
            className="glass border border-white/5 rounded-none p-8"
          >
            <h3 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] mb-6 text-silver-500">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill, si) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: gi * 0.1 + si * 0.04 }}
                  className="px-3 py-1.5 rounded-none text-[10px] font-mono font-bold uppercase tracking-widest border border-white/5 bg-surface-700 text-silver-400 hover:border-brand-500/20 hover:text-brand-400 transition-all cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
