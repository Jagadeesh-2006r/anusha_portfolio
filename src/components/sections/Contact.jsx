import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import emailjs from '@emailjs/browser'
import SectionWrapper from '../ui/SectionWrapper'
import SectionHeader from '../ui/SectionHeader'
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi'

const contactInfo = [
  { icon: <FiMail size={18} />, label: 'Email', value: 'anusha.s2024it@sece.ac.in', href: 'mailto:anusha.s2024it@sece.ac.in' },
  { icon: <FiPhone size={18} />, label: 'Phone', value: '+91 94872 38280', href: 'tel:+919487238280' },
  { icon: <FiLinkedin size={18} />, label: 'LinkedIn', value: 'linkedin.com/in/anusha-s-2024it', href: 'https://www.linkedin.com/in/anusha-s-2024it/' },
  { icon: <FiGithub size={18} />, label: 'GitHub', value: 'github.com/anushas2024it', href: 'https://github.com/anushas2024it' },
]

// Set these in .env — see .env.example
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'

export default function Contact() {
  const formRef = useRef()
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleChange = e => setFormData(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('sending')
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY)
      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
    setTimeout(() => setStatus('idle'), 4000)
  }

  return (
    <SectionWrapper id="contact">
      <SectionHeader title="Get In Touch" subtitle="Have an opportunity, project, or just want to connect? Reach out." />
      <div ref={ref} className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-5"
        >
          <p className="text-gray-400 leading-relaxed">
            I'm currently open to internships, full-time roles, freelance projects, and collaboration opportunities. Whether you're a recruiter, a fellow developer, or someone with a cool idea — let's talk.
          </p>
          <div className="space-y-3">
            {contactInfo.map(({ icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 glass rounded-xl group hover:border-brand-500/30 transition-all"
              >
                <div className="w-12 h-12 rounded-none bg-surface-700 border border-white/5 flex items-center justify-center text-silver-400 group-hover:bg-brand-500/10 group-hover:text-brand-400 transition-colors flex-shrink-0">
                  {icon}
                </div>
                <div>
                  <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-silver-500">{label}</p>
                  <p className="text-xs font-bold text-silver-300 group-hover:text-white transition-colors mt-1">{value}</p>
                </div>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <form ref={formRef} onSubmit={handleSubmit} className="card space-y-8">
            <div className="grid sm:grid-cols-2 gap-8">
              <div>
                <label className="block text-[10px] font-mono font-bold uppercase tracking-widest text-silver-500 mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="ANUSHA S"
                  className="w-full bg-transparent border-b border-surface-600 px-0 py-2 text-sm text-gray-200 placeholder-surface-500 focus:outline-none focus:border-brand-500 transition-all font-mono"
                />
              </div>
              <div>
                <label className="block text-[10px] font-mono font-bold uppercase tracking-widest text-silver-500 mb-2">Email Identity</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="ANUSHA.S2024IT@SECE.AC.IN"
                  className="w-full bg-transparent border-b border-surface-600 px-0 py-2 text-sm text-gray-200 placeholder-surface-500 focus:outline-none focus:border-brand-500 transition-all font-mono"
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-mono font-bold uppercase tracking-widest text-silver-500 mb-2">Message Payload</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                placeholder="DESCRIBE THE OPPORTUNITY OR PROJECT..."
                className="w-full bg-transparent border-b border-surface-600 px-0 py-2 text-sm text-gray-200 placeholder-surface-500 focus:outline-none focus:border-brand-500 transition-all resize-none font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed py-4"
            >
              {status === 'sending' ? (
                <><span className="w-4 h-4 border-2 border-surface-900/30 border-t-surface-900 rounded-full animate-spin" /> EXECUTING...</>
              ) : (
                <>INITIATE SECURE TRANSMISSION</>
              )}
            </button>

            {status === 'success' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-green-400 text-sm bg-green-500/10 border border-green-500/20 rounded-xl p-3">
                <FiCheckCircle /> Message sent successfully!
              </motion.div>
            )}
            {status === 'error' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-xl p-3">
                <FiAlertCircle /> Failed to send. Please try again or email directly.
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
