import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Testimonials from "@/components/sections/Testimonials";
import Projects from "@/components/sections/Projects";
import Process from "@/components/sections/Process";
import Services from "@/components/sections/Services";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#0A0A0A] min-h-screen">
      <Navbar />
      <Hero />
      <Marquee text="TESTIMONIALS" direction="forward" />
      <Testimonials />
      <Marquee text="PROJECTS" direction="reverse" />
      <Projects />
      <Marquee text="FLOW" direction="forward" />
      <Process />
      <Marquee text="SERVICES" direction="reverse" />
      <Services />
      <CTA />
      <Footer />
    </main>
  );
}
