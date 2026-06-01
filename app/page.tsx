import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Team from "@/components/Team";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden w-full">
      <Nav />
      <Hero />
      <Services />
      <About />
      <Team />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
