import HeroSection from '../components/home/HeroSection'
import IeltsVideoSection from '../components/ielts/IeltsVideoSection'
import WhyChooseUs from '../components/home/WhyChooseUs'
import StudyDestinations from '../components/home/StudyDestinations'
import FeaturedUniversities from '../components/home/FeaturedUniversities'
import ServicesSection from '../components/home/ServicesSection'
import ConsultationForm from '../components/home/ConsultationForm'
import SocialPreviewSection from '../components/home/SocialPreviewSection'
import HomeFaqSection from '../components/home/HomeFaqSection'
import CtaBanner from '../components/home/CtaBanner'

// Study abroad leads the page; IELTS sits lower as a supporting service.
export default function Home() {
  return (
    <>
      <HeroSection />
      <StudyDestinations />
      <WhyChooseUs />
      <CtaBanner />
      <FeaturedUniversities />
      <ServicesSection />
      <IeltsVideoSection />
      <HomeFaqSection />
      <ConsultationForm />
      <SocialPreviewSection />
    </>
  )
}
