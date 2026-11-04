import { motion } from 'framer-motion'
import { FiShield, FiUsers, FiAward, FiGlobe } from 'react-icons/fi'
import AnimatedSection from '../AnimatedSection'
import SectionBadge from '../SectionBadge'
import { useTheme } from '../../context/ThemeContext'

const features = [
  {
    icon: FiAward,
    title: 'PhD-Qualified Guidance',
    description: "Advice from a team with real academic experience — including Master's by Research and PhD pathways.",
    color: 'from-copper-600 to-copper-400',
  },
  {
    icon: FiGlobe,
    title: '8 Study Destinations',
    description: 'Australia, New Zealand, South Korea, UK, Canada, USA, Malaysia and Malta — compared honestly.',
    color: 'from-copper-600 to-copper-400',
  },
  {
    icon: FiShield,
    title: 'Scholarship & Visa Support',
    description: 'We find scholarships that fit your profile and prepare your visa file step by step.',
    color: 'from-copper-600 to-copper-400',
  },
  {
    icon: FiUsers,
    title: 'Local Team, Global Reach',
    description: 'Meet us in Dhaka, talk to us in Sydney, and get on-the-ground help in South Korea.',
    color: 'from-copper-600 to-copper-400',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    }
  }
}

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    }
  }
}

export default function WhyChooseUs() {
  const { isDark } = useTheme()

  return (
    <section aria-label="Why choose Global Talent" className="relative py-16 md:py-20 overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-copper-500/5 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-copper-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <SectionBadge variant="solid" size="lg">Why Global Talent</SectionBadge>
          {/* <h2 className="section-title mb-4">
            Why Choose <span className="gradient-text">Us?</span>
          </h2> */}
          <p className="section-subtitle">
            Honest, personal guidance for your higher study abroad — from choosing a course to landing on campus.
          </p>
        </AnimatedSection>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map(({ icon: Icon, title, description, color }) => (
            <motion.div
              key={title}
              variants={cardVariants}
              className="group glass-card-hover p-7 relative overflow-hidden"
            >
              {/* Top accent line */}
              <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              {/* Icon + stat */}
              <div className="flex items-start justify-between mb-6">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} p-0.5 shadow-lg`}>
                  <div className={`w-full h-full ${isDark ? 'bg-[#0f172a]' : 'bg-copper-50'} rounded-2xl flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${isDark ? 'text-white' : 'text-copper-600'}`} />
                  </div>
                </div>
              </div>

              <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-copper-900'} mb-3 transition-colors`}>{title}</h3>
              <p className={`${isDark ? 'text-slate-300' : 'text-copper-900/75'} text-base leading-relaxed`}>{description}</p>

              {/* Hover glow */}
              <div className={`absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl ${color} opacity-0 group-hover:opacity-5 blur-xl rounded-full transition-opacity duration-500 pointer-events-none`} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
