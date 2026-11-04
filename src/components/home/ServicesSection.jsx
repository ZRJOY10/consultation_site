import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiGlobe, FiFileText, FiDollarSign, FiBriefcase, FiBookOpen, FiBook } from 'react-icons/fi'
import AnimatedSection from '../AnimatedSection'
import SectionBadge from '../SectionBadge'
import { useTheme } from '../../context/ThemeContext'

const services = [
  { icon: FiGlobe, title: 'Study Abroad Counselling', description: 'Find the right country, university and course for your goals and budget.', link: '/services', color: 'from-copper-600 to-copper-400' },
  { icon: FiFileText, title: 'Admission & Visa Support', description: 'Applications, SOPs and a complete, carefully checked student visa file.', link: '/services', color: 'from-copper-600 to-copper-400' },
  { icon: FiDollarSign, title: 'Scholarship Guidance', description: 'Shortlist scholarships you can actually win and apply with confidence.', link: '/services', color: 'from-copper-600 to-copper-400' },
  { icon: FiBookOpen, title: 'Research & PhD Pathways', description: 'Supervisor identification and research proposal development for MRes and PhD.', link: '/services', color: 'from-copper-600 to-copper-400' },
  { icon: FiBriefcase, title: 'Career & Post-Study Planning', description: 'Plan for work rights, career options and pathways after graduation.', link: '/services', color: 'from-copper-600 to-copper-400' },
  { icon: FiBook, title: 'IELTS / PTE Preparation', description: 'Live classes and mock tests to reach the English score your offer needs.', link: '/ielts-program', color: 'from-copper-600 to-copper-400' },
]

export default function ServicesSection() {
  const { isDark } = useTheme()

  return (
    <section aria-label="Core services overview" className="py-16 md:py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-copper-950/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <SectionBadge variant="solid" size="lg">Our Services</SectionBadge>
          <h2 className="section-title mb-4">
            Everything You Need to <span className="gradient-text">Study Abroad</span>
          </h2>
          <p className="section-subtitle">
            One team for every step — from your first consultation to your first day on campus.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, description, link, color }, i) => (
            <AnimatedSection key={title} delay={i * 0.1}>
              <Link to={link}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="glass-card-hover p-7 h-full group relative overflow-hidden"
                >
                  {/* BG gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-[0.05] transition-opacity duration-500 pointer-events-none`} />

                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-2xl !bg-gradient-to-br ${color} p-0.5 mb-6 shadow-lg`}>
                    <div className={`w-full h-full rounded-2xl flex items-center justify-center ${isDark ? '!bg-copper-950/90' : '!bg-white'}`}>
                      <Icon className={`w-6 h-6 ${isDark ? '!text-copper-300' : '!text-copper-600'}`} />
                    </div>
                  </div>

                  <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-copper-900'} mb-3 transition-colors`}>{title}</h3>
                  <p className={`${isDark ? 'text-slate-300' : 'text-copper-900/75'} text-base leading-relaxed mb-5`}>{description}</p>

                  <div className={`flex items-center gap-2 text-sm font-medium bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
                    Learn more <FiArrowRight className="w-4 h-4 text-copper-400 group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
