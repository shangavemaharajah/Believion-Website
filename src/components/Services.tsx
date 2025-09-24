import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GlareCard } from "@/components/ui/glare-card"
import { FileText, Users, CheckCircle, Headphones, BookOpen, Plane } from "lucide-react"
import { fadeInUp } from "@/components/ui/motion"

const services = [
  {
    icon: FileText,
    title: "Document Preparation",
    description: "Complete assistance with visa documentation, application forms, and supporting documents",
    features: ["Document checklist", "Form filling assistance", "Document verification", "Translation services"]
  },
  {
    icon: Users,
    title: "Personal Consultation", 
    description: "One-on-one guidance from our visa experts throughout your application journey",
    features: ["Initial assessment", "Strategy planning", "Regular check-ins", "Expert advice"]
  },
  {
    icon: BookOpen,
    title: "University Selection",
    description: "Guidance on choosing the right university and program for your career goals",
    features: ["University matching", "Program analysis", "Application support", "Scholarship guidance"]
  },
  {
    icon: CheckCircle,
    title: "Application Review",
    description: "Thorough review of your complete application before submission",
    features: ["Quality assurance", "Error checking", "Optimization tips", "Submission guidance"]
  },
  {
    icon: Headphones,
    title: "Interview Preparation",
    description: "Mock interviews and preparation for visa interviews and university admissions",
    features: ["Mock sessions", "Question practice", "Confidence building", "Success strategies"]
  },
  {
    icon: Plane,
    title: "Pre-Departure Support",
    description: "Complete support for your journey to Europe including accommodation and orientation",
    features: ["Accommodation help", "Travel guidance", "Orientation sessions", "Local contacts"]
  }
]

const Services = () => {
  return (
    <section id="services" className="py-16 md:py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-12 md:mb-16 ${fadeInUp}`}>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-600 mb-4">
            Our Comprehensive Services
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            End-to-end support for your European study visa journey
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
