import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Users, CheckCircle, Headphones, BookOpen, Plane } from "lucide-react"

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
    <section id="services" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-navy mb-4">
            Our Comprehensive Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            End-to-end support for your European study visa journey
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-card transition-all duration-300 hover:-translate-y-1 border hover:border-accent/20">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-gradient-accent rounded-full w-fit group-hover:scale-110 transition-transform">
                  <service.icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-xl text-navy mb-2">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-accent flex-shrink-0" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services