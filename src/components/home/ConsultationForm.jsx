import { FiCheckCircle, FiMail } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa6'
import AnimatedSection from '../AnimatedSection'
import SectionBadge from '../SectionBadge'
import { useTheme } from '../../context/ThemeContext'
import ContactForm from '../forms/ContactForm'
import { contact } from '../../data/contact'

export default function ConsultationForm() {
  const { isDark } = useTheme()

  return (
    <section aria-label="Free consultation form" className="py-16 md:py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-copper-500/5 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-hero-pattern opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-copper-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Info */}
          <AnimatedSection direction="right">
            <SectionBadge variant="subtle" className="mb-6">Free Consultation</SectionBadge>
            <h2 className="section-title mb-6">
              Start Your <span className="gradient-text">Journey</span> Today
            </h2>
            <p className={`text-lg leading-relaxed mb-8 ${isDark ? 'text-slate-400' : 'text-copper-900/80'}`}>
              Book a FREE consultation with our expert counsellors. Get personalized advice on courses, universities, 
              scholarships and visa processes. No obligation, just expert guidance.
            </p>

            {/* Benefits */}
            <div className="space-y-4 mb-8">
              {[
                'Free consultation with an experienced counsellor',
                'University shortlist and scholarship options for your profile',
                'Clear visa requirements and next steps',
              ].map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-copper-500/20 border border-copper-500/30 flex items-center justify-center flex-shrink-0">
                    <FiCheckCircle className="w-3 h-3 text-copper-400" />
                  </div>
                  <span className={`text-base ${isDark ? 'text-slate-300' : 'text-copper-900/80'}`}>{benefit}</span>
                </div>
              ))}
            </div>

            {/* Direct contact */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={contact.bdWhatsappLink} target="_blank" rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5a] text-white font-semibold transition-colors">
                <FaWhatsapp className="w-5 h-5" /> WhatsApp Us
              </a>
              <a href={`mailto:${contact.bdEmail}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl glass-card font-semibold text-copper-800 dark:text-copper-200">
                <FiMail className="w-5 h-5" /> {contact.bdEmail}
              </a>
            </div>
          </AnimatedSection>

          {/* Right: Form */}
          <AnimatedSection direction="left">
            <ContactForm
              heading="Get Free Expert Advice"
              description="Fill out this contact form and we'll contact you within 24 hours."
              submitLabel="Book My Free Consultation"
              successTitle="We'll Be In Touch!"
              successDescription="Your consultation request has been received. Our team will contact you within 24 hours."
              source="Consultation Section"
              defaultSubject="Free consultation request"
            />
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
