import Header from "@/components/Header"
import Hero from "@/components/Hero"
import Services from "@/components/Services"
import CountryServices from "@/components/CountryServices"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <CountryServices />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
