import Nav from "@/components/landing/Nav";
import Hero from "@/components/landing/Hero";
import Marquee from "@/components/landing/Marquee";
import HowItWorks from "@/components/landing/HowItWorks";
import Services from "@/components/landing/Services";
import About from "@/components/landing/About";
import WhoFor from "@/components/landing/WhoFor";
import FAQ from "@/components/landing/FAQ";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Nav />
      <h1 className="sr-only">MediaGrowers — Turn your audience into recurring revenue</h1>
      <Hero />
      <Marquee />
      <HowItWorks />
      <Services />
      <About />
      <WhoFor />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
};

export default Index;
