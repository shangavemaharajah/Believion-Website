import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GlareCard } from "@/components/ui/glare-card"
import { CheckCircle, Plane, Monitor } from "lucide-react"
import { fadeInUp } from "@/components/ui/motion"

const services = [
  {
    icon: Plane,
    title: "Immigration Services",
    description: "Expert visa consultation and application support for your European education journey",
    features: ["Visa application assistance", "Document preparation", "Interview preparation", "Pre-departure support"]
  },
  {
    icon: Monitor,
    title: "IT Services",
    description: "Comprehensive IT solutions for businesses and educational institutions",
    features: ["Software development", "System integration", "IT consulting", "Technical support"]
  },
  {
    icon: CheckCircle,
    title: "BPO Services",
    description: "Business Process Outsourcing solutions tailored to your needs",
    features: ["Front Office BPO", "Back Office BPO", "Knowledge Process Outsourcing", "Customer support"]
  }
]

const Services = () => {
  return (
    <section id="services" className="py-16 md:py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-12 md:mb-16 ${fadeInUp}`}>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-600 mb-4">
            Our Services
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive solutions for your education, immigration, IT, and business needs
          </p>
        </div>
        
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 animate-stagger">
          {services.map((service, index) => (
            <GlareCard key={index} className="group">
              <div className="h-full flex flex-col">
                <div className="p-4 md:p-6 flex-grow">
                  <div className="text-center">
                    <div className="mx-auto mb-4 p-3 bg-gradient-to-r from-cyan-500 to-teal-400 rounded-full w-fit group-hover:scale-110 transition-transform hover-scale">
                      <service.icon className="h-5 w-5 md:h-6 md:w-6 text-white" />
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-blue-600 mb-2">{service.title}</h3>
                    <p className="text-gray-600 mb-4 text-sm md:text-base">
                      {service.description}
                    </p>
                  </div>
                   
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-cyan-400 flex-shrink-0" />
                        <span className="text-sm text-gray-800">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </GlareCard>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
