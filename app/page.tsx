import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Programs from "@/components/sections/Programs";
import Facilities from "@/components/sections/Facilities";
import Achievements from "@/components/sections/Achievements";
import Gallery from "@/components/sections/Gallery";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Programs />
      <Facilities />
      <Achievements />
      <Gallery />
      <Testimonials />
      <CTA />
      <Contact />
    </>
  );
}
