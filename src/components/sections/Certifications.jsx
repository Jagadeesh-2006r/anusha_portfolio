import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from '../ui/SectionWrapper'
import SectionHeader from '../ui/SectionHeader'
import { FiAward } from 'react-icons/fi'

const certs = [
  {
    title: 'Java Language',
    issuer: 'Udemy',
    emoji: '☕',
    color: 'from-surface-700 to-surface-600',
    border: 'border-white/5',
    text: 'text-silver-300',
  },
  {
    title: 'Concept of Java',
    issuer: 'Oracle',
    emoji: '🏢',
    color: 'from-surface-700 to-surface-600',
    border: 'border-white/5',
    text: 'text-silver-300',
  },
  {
    title: 'C Training',
    issuer: 'IIT Bombay',
    emoji: '📜',
    color: 'from-surface-700 to-surface-600',
    border: 'border-white/5',
    text: 'text-silver-300',
  },
  {
    title: 'C++ Training',
    issuer: 'IIT Bombay',
    emoji: '📄',
    color: 'from-surface-700 to-surface-600',
    border: 'border-white/5',
    text: 'text-silver-300',
  },
]

export default function Certifications() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <SectionWrapper id="certifications" className="bg-surface-800/30">
      <SectionHeader title="Certifications" subtitle="Verified skills and completed courses." />
      <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {certs.map((cert, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass border border-white/5 rounded-none p-8 group hover:border-brand-500/20 transition-all duration-300 flex flex-col gap-6"
          >
            <div className="w-14 h-14 rounded-none bg-surface-700 flex items-center justify-center text-3xl border border-white/5">
              {cert.emoji}
            </div>
            <div>
              <h3 className="text-xs font-display font-bold uppercase tracking-tight text-gray-100 leading-snug">{cert.title}</h3>
              <p className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-silver-500 mt-2">{cert.issuer}</p>
            </div>
            <div className="flex items-center gap-2 mt-auto">
              <FiAward size={12} className="text-brand-500/50" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-silver-600">Verified</span>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
