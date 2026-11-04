import { useState } from 'react'
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa6'
import AnimatedSection from './AnimatedSection'
import { consultants } from '../data/team'

function initials(name) {
  return name
    .replace(/^(Dr|Md)\.\s*/g, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
}

function Avatar({ name, photo }) {
  const [failed, setFailed] = useState(false)

  if (failed || !photo) {
    return (
      <div className="w-28 h-28 rounded-full bg-gradient-to-br from-copper-500 to-copper-700 text-[#fff] flex items-center justify-center text-3xl font-bold font-poppins ring-4 ring-white shadow-lg">
        {initials(name)}
      </div>
    )
  }

  return (
    <img
      src={photo}
      alt={`${name} portrait`}
      width="112"
      height="112"
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="w-28 h-28 rounded-full object-cover ring-4 ring-white shadow-lg"
    />
  )
}

export default function ConsultantCards({ title = 'Talk to Our Consultants', subtitle = 'Speak directly with our team in Bangladesh, Australia and South Korea.' }) {
  return (
    <section id="team" aria-label="Our consultants" className="py-20 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <AnimatedSection className="text-center mb-12">
          <h2 className="section-title text-3xl md:text-4xl mb-3">{title}</h2>
          <p className="section-subtitle">{subtitle}</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {consultants.map((person, i) => (
            <AnimatedSection key={person.name} delay={i * 0.1}>
              <article className="glass-card h-full p-7 flex flex-col items-center text-center">
                <Avatar name={person.name} photo={person.photo} />
                <h3 className="mt-5 text-xl font-bold font-poppins text-copper-900 dark:text-white">{person.name}</h3>
                <p className="text-copper-600 dark:text-copper-300 font-medium">{person.role}</p>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-copper-800/80 dark:text-slate-300">
                  <FiMapPin className="w-4 h-4 text-copper-500" /> {person.location}
                </p>

                <div className="mt-5 w-full space-y-2 text-sm">
                  <a href={`tel:+${person.whatsapp}`} className="flex items-center justify-center gap-2 text-copper-900 dark:text-slate-100 hover:text-copper-600">
                    <FiPhone className="w-4 h-4 text-copper-500" /> {person.phone}
                  </a>
                  <a href={`mailto:${person.email}`} className="flex items-center justify-center gap-2 text-copper-900 dark:text-slate-100 hover:text-copper-600 break-all">
                    <FiMail className="w-4 h-4 text-copper-500 flex-shrink-0" /> {person.email}
                  </a>
                </div>

                <a
                  href={`https://wa.me/${person.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5a] text-[#fff] font-semibold transition-colors"
                >
                  <FaWhatsapp className="w-5 h-5" /> WhatsApp
                </a>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
