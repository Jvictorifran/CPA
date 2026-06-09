import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import LegalModal from "@/components/LegalModal";
import { testimonials } from "@/data/testimonials";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Testimonials testimonials={testimonials} />
      </main>
      <Footer />
      <ContactModal />
      <LegalModal />
    </>
  );
}
