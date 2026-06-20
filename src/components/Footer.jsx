import { FiGithub, FiLinkedin, FiGlobe, FiHeart } from 'react-icons/fi'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { icon: <FiLinkedin size={18} />, href: 'https://www.linkedin.com/in/anusha-s-2024it/', label: 'LinkedIn' },
  { icon: <FiGithub size={18} />, href: 'https://github.com/anushas2024it', label: 'GitHub' },
  { icon: <FiGlobe size={18} />, href: '#', label: 'Portfolio' },
]

export default function Footer() {
  const handleNav = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-white/5 bg-surface-800/50">
      <div className="container-max px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <p className="text-xl font-display font-bold gradient-text uppercase tracking-tighter mb-3">Anusha S</p>
            <p className="text-xs text-silver-500 font-mono leading-relaxed uppercase tracking-wide">
              B.Tech IT Student <span className="text-brand-500 px-1">//</span> Full Stack Developer.
              <br />Precise digital engineering.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-silver-400 mb-6">Index</p>
            <ul className="space-y-3">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <button
                    onClick={() => handleNav(href)}
                    className="text-[10px] font-mono font-bold uppercase tracking-widest text-silver-500 hover:text-brand-400 transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-silver-400 mb-6">Connectivity</p>
            <div className="flex gap-4">
              {socials.map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-3 rounded-none bg-surface-700 border border-white/5 text-silver-400 hover:text-brand-400 transition-all"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-surface-500">
            © {new Date().getFullYear()} ANUSHA S. ALL RIGHTS RESERVED.
          </p>
          <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-surface-500 flex items-center gap-2">
            ENGINEERED BY <span className="text-silver-400">ANUSHA S</span>
            <FiHeart size={11} className="text-red-400" />
          </p>
        </div>
      </div>
    </footer>
  )
}
