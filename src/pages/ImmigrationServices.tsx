import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";

const ImmigrationServices = () => {
  const navigate = useNavigate();

  const immigrationServices = [
    {
      title: "Student Visa",
      description: "Comprehensive guidance for student visa applications to top European countries.",
      features: ["University selection assistance", "Document preparation", "Visa interview preparation", "Pre-departure orientation"],
      icon: "🎓"
    },
    {
      title: "Work Permit",
      description: "Professional assistance for securing work permits in European countries.",
      features: ["Job search support", "Work permit application", "Legal documentation", "Relocation assistance"],
      icon: "💼"
    },
    {
      title: "Family Reunification",
      description: "Help families reunite through proper immigration channels.",
      features: ["Eligibility assessment", "Application processing", "Document verification", "Follow-up services"],
      icon: "👨‍👩‍👧‍👦"
    },
    {
      title: "Permanent Residency",
      description: "Expert guidance for obtaining permanent residency in European countries.",
      features: ["Eligibility evaluation", "Application preparation", "Legal consultation", "Post-approval support"],
      icon: "🏠"
    },
    {
      title: "Citizenship Application",
      description: "Complete assistance for citizenship applications.",
      features: ["Requirements assessment", "Application submission", "Language test preparation", "Interview coaching"],
      icon: "🛂"
    },
    {
      title: "Business Immigration",
      description: "Tailored solutions for entrepreneurs and business professionals.",
      features: ["Business plan development", "Investment guidance", "Legal compliance", "Networking opportunities"],
      icon: "🌐"
    }
  ];

  const countryData = [
    {
      name: "Germany",
      flag: "🇩🇪",
      programs: ["Blue Card", "Job Seeker Visa", "EU Permanent Residency"],
      processingTime: "4-8 weeks"
    },
    {
      name: "United Kingdom",
      flag: "🇬🇧",
      programs: ["Skilled Worker Visa", "Innovator Visa", "Global Talent Visa"],
      processingTime: "3-6 weeks"
    },
    {
      name: "France",
      flag: "🇫🇷",
      programs: ["Talent Passport", "Tech Visa", "EU Blue Card"],
      processingTime: "2-4 weeks"
    },
    {
      name: "Latvia",
      flag: "🇱🇻",
      programs: ["EU Blue Card", "Startup Visa", "Temporary Residence Permit"],
      processingTime: "3-6 weeks"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <Header />
      
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="py-16 md:py-20 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              Immigration Services
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl max-w-3xl mx-auto mb-8"
            >
              Expert guidance for your immigration journey to Europe
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Button
                onClick={() => navigate("/contact")}
                className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold rounded-full transition-all duration-300 transform hover:scale-105"
              >
                Start Your Journey
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-3xl md:text-5xl font-bold text-blue-700 mb-4"
              >
                Our Immigration Services
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto"
              >
                Comprehensive immigration solutions tailored to your needs
              </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {immigrationServices.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
                >
                  <div className="p-6">
                    <div className="text-4xl mb-4">{service.icon}</div>
                    <h3 className="text-2xl font-bold text-blue-700 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="text-green-500 mr-2 mt-1">✓</span>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      onClick={() => navigate("/contact")}
                      className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white py-2.5 rounded-lg transition-all duration-300"
                    >
                      Learn More
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Country Specific Programs */}
        <section className="py-16 md:py-20 bg-gradient-to-br from-blue-50 to-cyan-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-3xl md:text-5xl font-bold text-blue-700 mb-4"
              >
                Country-Specific Programs
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto"
              >
                Specialized immigration programs for different European countries
              </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {countryData.map((country, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300"
                >
                  <div className="text-4xl mb-4">{country.flag}</div>
                  <h3 className="text-xl font-bold text-blue-700 mb-3">{country.name}</h3>
                  <div className="mb-4">
                    <p className="font-semibold text-gray-700 mb-2">Processing Time:</p>
                    <p className="text-cyan-600 font-medium">{country.processingTime}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-700 mb-2">Programs:</p>
                    <ul className="space-y-1">
                      {country.programs.map((program, idx) => (
                        <li key={idx} className="text-gray-600 text-sm">• {program}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-3xl md:text-5xl font-bold text-blue-700 mb-4"
              >
                Our Immigration Process
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto"
              >
                A streamlined approach to make your immigration journey smooth
              </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { step: 1, title: "Initial Consultation", description: "Assess your eligibility and determine the best immigration pathway" },
                { step: 2, title: "Document Preparation", description: "Gather and organize all necessary documents for your application" },
                { step: 3, title: "Application Submission", description: "Submit your application with expert guidance and review" },
                { step: 4, title: "Follow-up Support", description: "Continuous support until your immigration is successful" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-blue-700 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default ImmigrationServices;