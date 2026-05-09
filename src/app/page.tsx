import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import TechStack from "@/components/TechStack";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#030712] overflow-x-hidden">
      <Navbar />
      <Hero />
      <div className="section-divider" />
      <Stats />
      <div className="section-divider" />
      <Services />
      <div className="section-divider" />
      <WhyUs />
      <div className="section-divider" />
      <Process />
      <div className="section-divider" />
      <TechStack />
      <div className="section-divider" />
      <CTA />
      <div className="section-divider" />
      <Contact />
      <Footer />
    </main>
  );
}
