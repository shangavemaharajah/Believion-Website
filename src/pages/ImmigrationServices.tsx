import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { useEffect } from "react"
import { fadeInUp } from "@/components/ui/motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, Users, CheckCircle, Headphones, BookOpen, Plane, Shield, Globe, Clock, Facebook, Linkedin } from "lucide-react"

const ImmigrationServices = () => {
useEffect(() => {
document.title = "Immigration Services - Believion Euro Visa Pathfinder"
}, [])

const services = [
{
icon: FileText,
title: "Student Visa Processing",
description: "Complete assistance with student visa applications for European countries",
features: ["Document checklist", "Form filling assistance", "Application submission", "Status tracking"]
},
{
icon: Users,
title: "Family Reunification Visas",
description: "Helping families reunite through proper visa channels",
features: ["Eligibility assessment", "Document preparation", "Application support", "Follow-up services"]
},
{
icon: Shield,
title: "Work Visa & Permits",
description: "Guidance for employment-based immigration to Europe",
features: ["Work permit applications", "EU Blue Card processing", "Job search assistance", "Contract review"]
},
{
icon: Globe,
title: "Permanent Residency",
description: "Support for long-term residency and citizenship applications",
features: ["Eligibility evaluation", "Application preparation", "Language requirements", "Integration support"]
},
{
icon: Clock,
title: "Visa Extension & Renewal",
description: "Assistance with extending or renewing existing visas",
features: ["Extension applications", "Status changes", "Renewal processing", "Compliance checks"]
},
{
icon: Headphones,
title: "Appeals & Reapplications",
description: "Support for visa refusals and complex cases",
features: ["Refusal analysis", "Appeal preparation", "Reapplication strategy", "Legal representation"]
}
]

const benefits = [
"Expert guidance from experienced immigration consultants",
"High success rate across all visa categories",
"Personalized approach to each case",
"Up-to-date knowledge of immigration laws",
"Transparent process with regular updates",
"End-to-end support from application to approval"
]

return (
<div className="min-h-screen">
<Header />

  <section className="pt-32 pb-20 bg-gradient-subtle">
    <div className="container mx-auto px-4">
      <div className={`text-center mb-16 ${fadeInUp}`}>
        <h1 className="text-4xl md:text-6xl font-bold text-blue-600 mb-6">
          Immigration <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Services</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
          Professional immigration services for students, professionals, and families seeking to relocate to Europe
        </p>
        <div className="flex justify-center space-x-4">
          <a href="https://www.facebook.com/Believionlk?mibextid=ZbWKwL" target="_blank" rel="noopener noreferrer" className="w-10 h-10 md:w-12 md:h-12 bg-cyan-400/20 rounded-full flex items-center justify-center hover:bg-cyan-400/30 transition-colors hover-scale">
            <Facebook className="h-5 w-5 md:h-6 md:w-6 text-cyan-400" />
          </a>
          <a href="https://www.linkedin.com/company/believion/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 md:w-12 md:h-12 bg-cyan-400/20 rounded-full flex items-center justify-center hover:bg-cyan-400/30 transition-colors hover-scale">
            <Linkedin className="h-5 w-5 md:h-6 md:w-6 text-cyan-400" />
          </a>
        </div>
      </div>
    </div>
  </section>

  <section className="py-16 md:py-20 bg-white">
    <div className="container mx-auto px-4">
      <div className={`text-center mb-12 md:mb-16 ${fadeInUp}`}>
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-600 mb-4">
          Our Immigration Services
        </h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
          Comprehensive support for all your immigration needs to European countries
        </p>
      </div>
      
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 animate-stagger">
        {services.map((service, index) => (
          <Card key={index} className="group hover:shadow-card transition-all duration-300 hover:-translate-y-1 border hover:border-accent/20 hover-lift">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 p-3 bg-gradient-to-r from-cyan-500 to-teal-400 rounded-full w-fit group-hover:scale-110 transition-transform hover-scale">
                <service.icon className="h-5 w-5 md:h-6 md:w-6 text-white" />
              </div>
              <CardTitle className="text-lg md:text-xl font-bold text-blue-600">{service.title}</CardTitle>
              <CardDescription className="text-sm md:text-base">
                {service.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-cyan-400 flex-shrink-0" />
                    <span className="text-sm text-gray-800">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>

  <section className="py-16 md:py-20 bg-gradient-subtle">
    <div className="container mx-auto px-4">
      <div className={`text-center mb-12 md:mb-16 ${fadeInUp}`}>
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-600 mb-4">
          Why Choose Our Immigration Services
        </h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
          Experience the difference with our expert immigration consultants
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto animate-stagger">
        {benefits.map((benefit, index) => (
          <Card key={index} className="group hover:shadow-card transition-all duration-300 hover:-translate-y-1 border hover:border-accent/20 hover-lift">
            <CardContent className="p-6">
              <div className="flex items-start space-x-3">
                <Badge variant="outline" className="bg-gradient-to-r from-cyan-400 to-teal-400 text-white border-0 mt-1">
                  {index + 1}
                </Badge>
                <p className="text-gray-800 text-sm md:text-base">
                  {benefit}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
  
  <Footer />
</div>


);
};

export default ImmigrationServices;