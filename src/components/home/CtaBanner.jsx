import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa6'
import AnimatedSection from '../AnimatedSection'
import { contact } from '../../data/contact'

export default function CtaBanner({
  title = 'Not sure which country is right for you?',
  text = 'Get a free profile assessment — we will suggest countries, universities and scholarships that match your grades and budget.',
}) {
  return (
    <section aria-label="Free consultation call to action" className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <div className="rounded-3xl bg-gradient-to-br from-copper-600 to-copper-800 px-6 py-10 sm:px-12 sm:py-12 text-center shadow-xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-poppins text-white mb-3">{title}</h2>
            <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto mb-8">{text}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/book-consultation"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-copper-800 font-semibold hover:bg-copper-50 transition-colors"
              >
                Book Free Consultation <FiArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={contact.bdWhatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#25D366] hover:bg-[#1ebe5a] text-white font-semibold transition-colors"
              >
                <FaWhatsapp className="w-5 h-5" /> WhatsApp Us
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
