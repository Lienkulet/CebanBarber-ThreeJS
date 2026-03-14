import Navbar from './components/navbar/Navbar';
import Hero from './components/hero/Hero';
import ServicesSection from './components/services/ServicesSection';
import AboutSection from './components/sections/AboutSection';
import GallerySection from './components/sections/GallerySection';
import ContactSection from './components/sections/ContactSection';
import CustomCursor from './components/ui/CustomCursor';

export default function App() {
  return (
    <main className="relative">
      <CustomCursor />
      <Navbar />
      <Hero />
      <ServicesSection />
      <AboutSection />
      <GallerySection />
      <ContactSection />
    </main>
  );
}
