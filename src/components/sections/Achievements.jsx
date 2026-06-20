import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from '../ui/SectionWrapper'
import SectionHeader from '../ui/SectionHeader'

const achievements = [
  {
    title: 'Agentica 2.0 Hackathon',
    detail: 'Participated – 2026',
    emoji: '🤖',
    color: 'from-surface-700 to-surface-600',
    border: 'border-white/5',
    text: 'text-silver-300',
  },
  {
    title: 'Smart Motion Hackathon',
    detail: 'Participated – 2025',
    emoji: '🚀',
    color: 'from-surface-700 to-surface-600',
    border: 'border-white/5',
    text: 'text-silver-300',
  },
]

export default function Achievements() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <SectionWrapper id="achievements" className="bg-surface-800/30">
      <SectionHeader title="Achievements" subtitle="Recognition and milestones along the way." />
      <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {achievements.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="card flex flex-col items-center text-center gap-4 group"
          >
            <div className="w-14 h-14 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-3xl">
              {item.emoji}
            </div>
            <h3 className="text-sm font-bold text-gray-100 leading-tight">{item.title}</h3>
            <span className="tag">{item.detail}</span>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
