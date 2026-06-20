import { motion } from 'framer-motion'
import { FiDownload, FiMail, FiGithub, FiLinkedin, FiGlobe } from 'react-icons/fi'
// Replace src/assets/profile.jpg with your actual square photo
// The component shows initials "AS" as fallback if image is missing
const PROFILE_IMG = '/profile.png'

const socials = [
  { icon: <FiLinkedin size={20} />, href: 'https://www.linkedin.com/in/anusha-s-2024it/', label: 'LinkedIn' },
  { icon: <FiGithub size={20} />, href: 'https://github.com/anushas2024it', label: 'GitHub' },
  { icon: <FiGlobe size={20} />, href: '#', label: 'Portfolio' },
]

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
})

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 pt-16"
    >
      {/* Background glow blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full opacity-[0.03]"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.5) 0%, transparent 70%)' }} />
        <div className="absolute -top-24 -right-24 w-[600px] h-[600px] rounded-full opacity-[0.05]"
          style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.3) 0%, transparent 70%)' }} />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.01]"
        style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="container-max relative z-10 flex flex-col-reverse lg:flex-row items-center justify-between gap-12 py-12">
        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left max-w-2xl">
          <motion.div {...fadeUp(0.1)} className="flex items-center gap-2 mb-4 justify-center lg:justify-start">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium bg-brand-500/10 text-brand-300 border border-brand-500/20">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Open to Opportunities
            </span>
          </motion.div>

          <motion.h1 {...fadeUp(0.2)} className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            Hi, I'm{' '}
            <span className="gradient-text uppercase">Anusha S</span>
          </motion.h1>

          <motion.p {...fadeUp(0.3)} className="text-lg sm:text-xl text-gray-400 font-medium mb-4">
            B.Tech Information Technology Student <span className="text-brand-400 px-2">|</span> Full Stack Developer
          </motion.p>

          <motion.p {...fadeUp(0.4)} className="text-gray-500 text-base leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
            "Engineering impactful digital solutions through precise full-stack development and algorithmic rigor."
          </motion.p>

          <motion.div {...fadeUp(0.5)} className="flex flex-wrap gap-4 justify-center lg:justify-start mb-10">
            <a href="/resume.pdf" download className="btn-primary">
              <FiDownload size={16} /> Download Resume
            </a>
            <button onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })} className="btn-outline">
              <FiMail size={16} /> Get In Touch
            </button>
          </motion.div>

          <motion.div {...fadeUp(0.6)} className="flex items-center gap-3 justify-center lg:justify-start">
            {socials.map(({ icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-3 rounded-xl border border-white/10 text-gray-400 hover:text-brand-400 hover:border-brand-500/40 hover:bg-brand-500/5 transition-all duration-300"
              >
                {icon}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="flex-shrink-0 flex items-center justify-center"
        >
          <div className="relative">
            {/* Outer animated ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-4 rounded-full border border-dashed border-brand-500/30"
            />
            {/* Middle glow ring */}
            <div className="absolute -inset-2 rounded-full bg-silver-gradient opacity-10 blur-xl animate-pulse-slow" />
            {/* Inner gradient border */}
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full p-1 bg-gradient-to-br from-brand-500 via-accent-500 to-brand-400 animate-float">
              <div className="w-full h-full rounded-full overflow-hidden bg-surface-700">
                <img
                  src={PROFILE_IMG}
                  alt="Anusha S – Profile"
                  className="w-full h-full object-cover"
                  onError={e => {
                    e.target.style.display = 'none'
                    e.target.nextElementSibling.style.display = 'flex'
                  }}
                />
              {/* Fallback initials */}
              <div
                className="w-full h-full flex items-center justify-center text-6xl font-bold gradient-text"
                style={{ display: 'none' }}
              >
                AS
              </div>
              </div>
            </div>
            {/* Floating badges */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -right-4 top-8 glass rounded-xl px-3 py-2 text-xs font-semibold text-brand-300 shadow-card"
            >
              🚀 MERN Stack
            </motion.div>
            <motion.div
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -left-6 bottom-10 glass rounded-xl px-3 py-2 text-xs font-semibold text-accent-300 shadow-card"
            >
              ⚙️ DevOps Arch
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-gray-600 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border border-gray-700 flex items-start justify-center p-1"
        >
          <div className="w-1 h-2 rounded-full bg-brand-400" />
        </motion.div>
      </motion.div>
    </section>
  )
}
