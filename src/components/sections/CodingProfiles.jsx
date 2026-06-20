import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import SectionWrapper from '../ui/SectionWrapper'
import SectionHeader from '../ui/SectionHeader'

const profiles = [
  {
    platform: 'LeetCode',
    emoji: '🧩',
    color: 'from-yellow-500/20 to-orange-500/20',
    border: 'border-yellow-500/20',
    text: 'text-yellow-400',
    link: 'https://leetcode.com',
    stats: [
      { label: 'Rank', value: 1272037, suffix: '' },
      { label: 'Solved', value: 100, suffix: '+' },
    ],
  },
  {
    platform: 'Skillrack',
    emoji: '⚡',
    color: 'from-blue-500/20 to-cyan-500/20',
    border: 'border-blue-500/20',
    text: 'text-blue-400',
    link: 'https://skillrack.com',
    stats: [
      { label: 'Rank', value: 25123, suffix: '' },
      { label: 'Problems', value: 900, suffix: '+' },
    ],
  },
]

export default function CodingProfiles() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <SectionWrapper id="coding">
      <SectionHeader title="Coding Profiles" subtitle="Competitive programming and problem solving." />
      <div ref={ref} className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
        {profiles.map((p, i) => (
          <motion.a
            key={i}
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            className="glass border border-white/5 rounded-none p-8 flex flex-col gap-6 group hover:border-brand-500/20 transition-all duration-300"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-none bg-surface-700 flex items-center justify-center text-2xl border border-white/5 text-silver-300">
                {p.emoji}
              </div>
              <div>
                <h3 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-silver-500">{p.platform}</h3>
                {p.badge && <p className="text-[9px] font-mono text-brand-500/50 uppercase tracking-tighter mt-1">{p.badge}</p>}
              </div>
            </div>
            <div className="grid gap-3">
              {p.stats.map(stat => (
                <div key={stat.label} className="flex items-center justify-between border-b border-surface-600 pb-2 last:border-0 last:pb-0">
                  <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-silver-600">{stat.label}</span>
                  <span className="text-xl font-display font-bold text-silver-200">
                    {inView ? (
                      <CountUp end={stat.value} duration={2} separator="," suffix={stat.suffix} />
                    ) : '0'}
                  </span>
                </div>
              ))}
            </div>
          </motion.a>
        ))}
      </div>
    </SectionWrapper>
  )
}
