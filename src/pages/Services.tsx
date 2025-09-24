import Header from "@/components/Header"
import Footer from "@/components/Footer"
import ServicesComponent from "@/components/Services"
import { useEffect } from "react"
import { fadeInUp } from "@/components/ui/motion"

const ServicesPage = () => {
  useEffect(() => {
    document.title = "Our Services - Believion Euro Visa Pathfinder"
  }, [])

  return (
    <div className="min-h-screen">
      <Header />
      
      <section className="pt-32 pb-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 ${fadeInUp}`}>
            <h1 className="text-4xl md:text-6xl font-bold text-blue-600 mb-6">
              Our <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Services</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive visa consultation and application support for your European education journey
            </p>
          </div>
        </div>
      </section>

      <ServicesComponent />
      
      <Footer />
    </div>
  );
};

export default ServicesPage;