import CityGridBackground from './sections/CityGridBackground';
import Navigation from './sections/Navigation';
import HeroSection from './sections/HeroSection';
import TrustBar from './sections/TrustBar';
import FeaturedInventory from './sections/FeaturedInventory';
import WhyBuyFromUs from './sections/WhyBuyFromUs';
import ShowroomVideo from './sections/ShowroomVideo';
import Testimonials from './sections/Testimonials';
import UrgencySection from './sections/UrgencySection';
import LoanCalculator from './sections/LoanCalculator';
import RequestCar from './sections/RequestCar';
import ContactLocation from './sections/ContactLocation';
import Footer from './sections/Footer';
import StickyWhatsApp from './sections/StickyWhatsApp';

export default function App() {
  return (
    <>
      <CityGridBackground />
      <Navigation />
      <main>
        <HeroSection />
        <TrustBar />
        <FeaturedInventory />
        <WhyBuyFromUs />
        <ShowroomVideo />
        <Testimonials />
        <UrgencySection />
        <LoanCalculator />
        <RequestCar />
        <ContactLocation />
      </main>
      <Footer />
      <StickyWhatsApp />
    </>
  );
}
