import Hero from './components/Hero';
import GoogleReviews from './components/GoogleReviews';
import About from './components/About';
import DentalTreatments from './components/DentalTreatments';
import WhyChooseUs from './components/WhyChooseUs';
import MeetDentist from './components/MeetDentist';
import VisitExperience from './components/VisitExperience';
import FAQs from './components/FAQs';
import ContactLocation from './components/ContactLocation';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dental Clinic in Taloja Phase 1 | KC Dental Care',
  description:
    'Looking for a dental clinic in Taloja Phase 1? Visit KC Dental Care for general, preventive, cosmetic, orthodontic and comprehensive dental treatments. Call 093265 72053.',
};

export default function Home() {
  return (
    <>
      <Hero />
      <GoogleReviews />
      <About />
      <DentalTreatments />
      <WhyChooseUs />
      <MeetDentist />
      <VisitExperience />
      <FAQs />
      <ContactLocation />
    </>
  );
}
