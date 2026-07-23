import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BlobBackground from "@/components/effects/BlobBackground";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Games from "@/components/sections/Games";
import Stories from "@/components/sections/Stories";
import Drawing from "@/components/sections/Drawing";
import Videos from "@/components/sections/Videos";
import Education from "@/components/sections/Education";
import Gallery from "@/components/sections/Gallery";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import FloatingEmojis from "@/components/effects/FloatingEmojis";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <BlobBackground />
      <Navbar />
      <FloatingEmojis />

      <div className="relative z-10">
        <Hero />
        <About />
        <Services />
        <Games />
        <Stories />
        <Drawing />
        <Videos />
        <Education />
        <Gallery />
        <Testimonials />
        <FAQ />
        <Contact />
      </div>

      <Footer />
    </main>
  );
}
