import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionWrapper from '../ui/SectionWrapper'
import SectionHeader from '../ui/SectionHeader'
import { FiGithub, FiExternalLink } from 'react-icons/fi'

const projects = [
  {
    title: 'AI Chatbot Project',
    subtitle: 'NLP, React, Node.js',
    description: 'Developed an intelligent chatbot utilizing Natural Language Processing (NLP) to provide automated responses and enhance user interaction.',
    tech: ['React', 'Node.js', 'NLP', 'Socket.io'],
    features: [
      'Natural Language Processing',
      'Real-time communication',
      'Automated response system',
      'Context-aware conversations',
    ],
    emoji: '💬',
    color: 'from-surface-700 to-surface-600',
    border: 'border-white/5',
    accent: 'text-silver-300',
    github: '#',
    demo: '#',
  },
  {
    title: 'Tetris game',
    subtitle: 'Python, OOP Concepts',
    description: 'Created a Tetris game implementing core game logic such as block movement, rotation, collision detection, line clearing, and score tracking using OOP principles.',
    tech: ['Python', 'OOP'],
    features: [
      'Block movement & rotation',
      'Collision detection',
      'Line clearing & score tracking',
      'Organized using functions and classes',
    ],
    emoji: '🧱',
    color: 'from-surface-700 to-surface-600',
    border: 'border-white/5',
    accent: 'text-silver-300',
    github: '#',
    demo: '#',
  },
  {
    title: 'Payroll Management System',
    subtitle: 'Java, MySQL, DBMS',
    description: 'Developed a Java-based Payroll Management System to automate employee salary processing, including attendance tracking, salary calculation, and payslip generation.',
    tech: ['Java', 'MySQL', 'DBMS'],
    features: [
      'Employee salary processing',
      'Attendance tracking',
      'Payslip generation',
      'Secure data handling',
    ],
    emoji: '💸',
    color: 'from-surface-700 to-surface-600',
    border: 'border-white/5',
    accent: 'text-silver-300',
    github: '#',
    demo: '#',
  },
  {
    title: 'Medicine Management System',
    subtitle: 'Java, Spring Boot, Hibernate, MySQL',
    description: 'Built a web-based pharmacy inventory system to manage medicine stock, expiry tracking, and low-stock alerts with secure authentication and CRUD operations.',
    tech: ['Java', 'Spring Boot', 'Hibernate', 'MySQL'],
    features: [
      'Medicine stock management',
      'Expiry tracking & low-stock alerts',
      'Secure authentication',
      'CRUD operations',
    ],
    emoji: '💊',
    color: 'from-surface-700 to-surface-600',
    border: 'border-white/5',
    accent: 'text-silver-300',
    github: '#',
    demo: '#',
  },
  {
    title: 'Product Catalog Management System',
    subtitle: 'MongoDB, Express.js, React.js, Node.js',
    description: 'Developed a full-stack Product Catalog Management System with RESTful APIs to perform CRUD operations and manage product details like name, price, category, and stock.',
    tech: ['MERN Stack', 'RESTful APIs'],
    features: [
      'Manage product details',
      'RESTful APIs for CRUD operations',
      'Responsive React frontend',
      'Node.js backend with MongoDB',
    ],
    emoji: '📦',
    color: 'from-surface-700 to-surface-600',
    border: 'border-white/5',
    accent: 'text-silver-300',
    github: '#',
    demo: '#',
  },
]

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <SectionWrapper id="projects" className="bg-surface-800/30">
      <SectionHeader title="Projects" subtitle="Things I've built that solve real-world problems." />
      <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.12 }}
            className="glass rounded-2xl overflow-hidden border border-white/10 group hover:border-brand-500/30 transition-all duration-500 flex flex-col"
          >
            {/* Header */}
            <div className={`p-6 pb-4 bg-gradient-to-br ${p.color} border-b border-white/5`}>
              <div className="flex items-start justify-between mb-4">
                <span className="text-3xl">{p.emoji}</span>
                <div className="flex gap-2">
                  <a href={p.github} target="_blank" rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-brand-400 hover:border-brand-500/30 transition-all"
                    title="View on GitHub">
                    <FiGithub size={15} />
                  </a>
                  <a href={p.demo} target="_blank" rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-brand-400 hover:border-brand-500/30 transition-all"
                    title="Live Demo">
                    <FiExternalLink size={15} />
                  </a>
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-100 leading-tight group-hover:text-white transition-colors">{p.title}</h3>
              <p className="text-xs text-brand-400 font-medium mt-1">{p.subtitle}</p>
            </div>

            {/* Body */}
            <div className="p-6 flex-1 flex flex-col gap-4">
              <p className="text-gray-400 text-sm leading-relaxed">{p.description}</p>

              {/* Features */}
              <ul className="space-y-2">
                {p.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-gray-500">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-500/50 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/5">
                {p.tech.map(t => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
