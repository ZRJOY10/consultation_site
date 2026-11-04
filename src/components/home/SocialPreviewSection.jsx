import { FiArrowUpRight, FiClock, FiUsers } from 'react-icons/fi'
import { FaFacebookF, FaYoutube } from 'react-icons/fa'
import AnimatedSection from '../AnimatedSection'
import SectionBadge from '../SectionBadge'
import { useTheme } from '../../context/ThemeContext'

const socialPlatforms = [
  {
    id: 'facebook',
    title: 'Facebook',
    subtitle: 'Global Talent Education',
    description: 'Scholarship alerts, intake deadlines, admission updates and live Q&A with our counsellors.',
    url: 'https://www.facebook.com/share/1HyZANYn9a/?mibextid=wwXIfr',
    icon: FaFacebookF,
    header: 'from-blue-700 to-blue-500',
    button: 'bg-blue-600 hover:bg-blue-500',
    cta: 'Follow on Facebook',
  },
  {
    id: 'youtube',
    title: 'YouTube',
    subtitle: '@Globaltalenteducation',
    description: 'Visa walkthroughs, country guides and interview preparation videos.',
    url: 'https://www.youtube.com/@Globaltalenteducation',
    icon: FaYoutube,
    header: 'from-red-700 to-red-500',
    button: 'bg-red-600 hover:bg-red-500',
    cta: 'Subscribe on YouTube',
  },
]

export default function SocialPreviewSection() {
  const { isDark } = useTheme()

  return (
    <section aria-label="Official social media channels" className="py-16 md:py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-copper-500/5 to-transparent pointer-events-none" />
      <div className="absolute -top-16 -left-20 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-20 w-96 h-96 rounded-full bg-red-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 xl:gap-10 items-start">
          <AnimatedSection direction="right" className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <SectionBadge variant="subtle" className="mb-5">Stay Connected</SectionBadge>
              <h2 className="section-title mb-5">
                Visit Our
                <span className="block gradient-text">Official Pages</span>
              </h2>
              <p className={`text-base leading-relaxed mb-7 ${isDark ? 'text-slate-300' : 'text-copper-900/75'}`}>
                Follow us for scholarship alerts, intake deadlines and free study-abroad guidance.
              </p>
              <div className="space-y-3">
                <div className={`glass-card px-4 py-3 flex items-center gap-3 ${isDark ? 'text-slate-200' : 'text-copper-900/85'}`}>
                  <FiUsers className="w-4 h-4 text-copper-500" />
                  Free guidance & live Q&A
                </div>
                <div className={`glass-card px-4 py-3 flex items-center gap-3 ${isDark ? 'text-slate-200' : 'text-copper-900/85'}`}>
                  <FiClock className="w-4 h-4 text-copper-500" />
                  Regular intake & scholarship updates
                </div>
              </div>
            </div>
          </AnimatedSection>

          <div className="lg:col-span-8 grid grid-cols-1 xl:grid-cols-2 gap-6">
            {socialPlatforms.map((platform) => {
              const PlatformIcon = platform.icon

              return (
                <AnimatedSection key={platform.id} direction="left" delay={platform.id === 'youtube' ? 0.12 : 0}>
                  <article className="glass-card overflow-hidden h-full flex flex-col">
                    <div className={`relative h-32 bg-gradient-to-br ${platform.header} flex items-center justify-center`}>
                      <PlatformIcon className="w-14 h-14 text-[#fff]" />
                    </div>

                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-3 mb-4">
                        <img
                          src="/organization-logo.webp"
                          alt="Global Talent Education logo"
                          width="48"
                          height="48"
                          className="w-12 h-12 rounded-xl object-contain bg-copper-900 p-1"
                          loading="lazy"
                          decoding="async"
                        />
                        <div className="min-w-0">
                          <p className={`font-semibold text-lg ${isDark ? 'text-white' : 'text-copper-900'}`}>{platform.title}</p>
                          <p className={`text-sm truncate ${isDark ? 'text-slate-400' : 'text-copper-900/70'}`}>{platform.subtitle}</p>
                        </div>
                      </div>

                      <p className={`text-base leading-relaxed mb-6 flex-1 ${isDark ? 'text-slate-300' : 'text-copper-900/80'}`}>
                        {platform.description}
                      </p>

                      <a
                        href={platform.url}
                        target="_blank"
                        rel="noreferrer"
                        className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-base font-semibold text-[#fff] transition-colors ${platform.button}`}
                      >
                        {platform.cta}
                        <FiArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </article>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
