import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiPhone, FiMail, FiMapPin, FiFacebook, FiInstagram, FiLinkedin, FiYoutube } from 'react-icons/fi'
import { FaXTwitter } from 'react-icons/fa6'
import { FaWhatsapp } from 'react-icons/fa6'
import { useTheme } from '../context/ThemeContext'
import { offices } from '../data/addresses'
import { contact } from '../data/contact'
import mainLogo from '../assets/images/logo.webp'

const footerLinks = {
  company: [
    { label: 'About Us', path: '/about' },
    { label: 'Our Consultants', path: '/about#team' },
    { label: 'Universities', path: '/universities' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' },
  ],
  services: [
    { label: 'Study Abroad Counselling', path: '/services' },
    { label: 'Visa Processing', path: '/services' },
    { label: 'Scholarship Assistance', path: '/services' },
    { label: 'PTE Training', path: '/pte-training' },
    { label: 'Migration Advice', path: '/services' },
  ],
  destinations: [
    { label: 'Australia', path: '/destinations/australia' },
    { label: 'New Zealand', path: '/destinations/new-zealand' },
    { label: 'South Korea', path: '/destinations/south-korea' },
    { label: 'Canada', path: '/destinations/canada' },
    { label: 'United Kingdom', path: '/destinations/uk' },
    { label: 'United States', path: '/destinations/usa' },
    { label: 'Malaysia', path: '/destinations/malaysia' },
    { label: 'Malta', path: '/destinations/malta' },
  ],
}

const socials = [
  { icon: FiFacebook, href: 'https://www.facebook.com/share/1HyZANYn9a/?mibextid=wwXIfr', label: 'Facebook' },
  { icon: FiInstagram, href: 'https://www.instagram.com/globaltalenteducationau/', label: 'Instagram' },
  { icon: FiLinkedin, href: 'https://www.linkedin.com/in/dr-kazi-saiful-islam-b695311b1/', label: 'LinkedIn' },
  { icon: FiYoutube, href: 'https://www.youtube.com/@Globaltalenteducation', label: 'YouTube' },
  { icon: FaXTwitter, href: 'https://x.com/GlobalTalentEdu', label: 'X (Twitter)' },
]

export default function Footer() {
  const { isDark } = useTheme()

  return (
    <footer className={`relative overflow-hidden border-t transition-colors duration-300 ${
      isDark
        ? 'bg-copper-950 border-copper-600/20'
        : 'bg-copper-50 border-copper-200/60'
    }`}>
      {/* Glow */}
      <div className={`absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none ${
        isDark ? 'bg-copper-600/[0.03]' : 'bg-copper-400/[0.04]'
      }`} />
      <div className={`absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none ${
        isDark ? 'bg-copper-600/[0.02]' : 'bg-copper-300/[0.03]'
      }`} />

      <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-8">
        {/* Top section */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b ${
          isDark ? 'border-white/[0.04]' : 'border-copper-200/30'
        }`}>
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex mb-6">
              <div className={`rounded-xl transition-all duration-300 ${
                isDark ? '' : 'bg-copper-900/95 ring-1 ring-copper-700/40 px-2 py-1 shadow-sm'
              }`}>
                <img
                  src={mainLogo}
                  alt="Global Talent Education logo"
                  width="7609"
                  height="2453"
                  className="h-11 sm:h-12 w-auto max-w-[170px] sm:max-w-[220px] object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </Link>
            <p className={`text-sm leading-relaxed mb-6 max-w-xs ${isDark ? 'text-slate-400' : 'text-copper-900/75'}`}>
              Your trusted partner for study abroad, visa processing, and scholarship guidance. Guiding students from Bangladesh and beyond to universities in Australia, New Zealand, South Korea, the UK, Canada, USA and more.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-all duration-200 ${
                    isDark
                      ? 'bg-white/[0.04] border-white/[0.06] text-slate-500 hover:text-white hover:bg-copper-600/10 hover:border-copper-500/20'
                      : 'bg-copper-50 border-copper-200/40 text-copper-500 hover:text-copper-800 hover:bg-copper-100 hover:border-copper-300/40'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className={`text-sm font-semibold mb-4 uppercase tracking-wider ${
                isDark ? 'text-white' : 'text-copper-900'
              }`}>
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map(({ label, path }) => (
                  <li key={label}>
                    <Link
                      to={path}
                      className={`text-sm hover:translate-x-1 inline-block transition-all duration-200 ${
                        isDark ? 'text-slate-500 hover:text-slate-300' : 'text-copper-900/75 hover:text-copper-800'
                      }`}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact info */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-8 border-b ${
          isDark ? 'border-white/[0.04]' : 'border-copper-200/30'
        }`}>
          {[
            { icon: FaWhatsapp, label: 'WhatsApp (Bangladesh)', value: contact.bdPhone, href: contact.bdWhatsappLink },
            { icon: FiMail, label: 'Email Us', value: contact.bdEmail, href: `mailto:${contact.bdEmail}` },
            { icon: FiPhone, label: 'Call Bangladesh', value: contact.bdPhone, href: contact.bdTelLink },
            { icon: FiPhone, label: 'Call Australia', value: contact.auPhone, href: contact.auTelLink },
          ].map(({ icon: Icon, label, value, href }) => (
            <a key={label} href={href} className="flex items-center gap-3 group">
              <div className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors ${
                isDark
                  ? 'bg-copper-600/[0.08] border-copper-500/15 text-copper-400 group-hover:bg-copper-600/15'
                  : 'bg-copper-100/60 border-copper-200/40 text-copper-600 group-hover:bg-copper-100'
              }`}>
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <p className={`text-xs ${isDark ? 'text-slate-600' : 'text-copper-700'}`}>{label}</p>
                <p className={`text-sm transition-colors ${
                  isDark ? 'text-slate-400 group-hover:text-white' : 'text-copper-900/85 group-hover:text-copper-900'
                }`}>{value}</p>
              </div>
            </a>
          ))}
        </div>

        {/* Office Locations */}
        <div className={`py-8 border-b ${isDark ? 'border-white/[0.04]' : 'border-copper-200/30'}`}>
          <h4 className={`text-sm font-semibold mb-6 uppercase tracking-wider ${
            isDark ? 'text-white' : 'text-copper-900'
          }`}>Our Uber Offices</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {offices.map(({ city, country, address, phone }) => (
              <div key={city} className={`text-xs ${isDark ? 'text-slate-400' : 'text-copper-900/75'}`}>
                <p className={`font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-copper-700'}`}>{city}, {country}</p>
                <p className="mb-2 leading-relaxed">{address}</p>
                <a href={`tel:${phone.replace(/\s/g, '')}`} className={`${isDark ? 'text-copper-400 hover:text-copper-300' : 'text-copper-600 hover:text-copper-800'} transition-colors`}>
                  {phone}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className={`text-xs ${isDark ? 'text-slate-600' : 'text-copper-800/70'}`}>
            © {new Date().getFullYear()} Global Talent Education. All rights reserved.
          </p>
          <div className={`flex items-center gap-6 text-xs ${isDark ? 'text-slate-600' : 'text-copper-800/70'}`}>
            <Link to="/privacy-policy" className={`transition-colors ${isDark ? 'hover:text-slate-400' : 'hover:text-copper-700'}`}>Privacy Policy</Link>
            <Link to="/terms-of-service" className={`transition-colors ${isDark ? 'hover:text-slate-400' : 'hover:text-copper-700'}`}>Terms of Service</Link>
            <Link to="/cookie-policy" className={`transition-colors ${isDark ? 'hover:text-slate-400' : 'hover:text-copper-700'}`}>Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
