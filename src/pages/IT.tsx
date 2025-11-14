import { useEffect } from "react"
import { fadeInUp } from "@/components/ui/motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Database, Code, Monitor, Server, Cloud, Shield, CheckCircle, Cpu, Wifi, Facebook, Linkedin } from "lucide-react"

const ITServices = () => {
useEffect(() => {
document.title = "IT Services - Believion"
}, [])

const services = [
{
icon: Database,
title: "Database Management",
description: "Comprehensive database solutions for efficient data storage and retrieval",
features: ["Database design", "Data migration", "Performance optimization", "Security implementation"]
},
{
icon: Code,
title: "Software Development",
description: "Custom software solutions tailored to your business requirements",
features: ["Web applications", "Mobile apps", "API development", "System integration"]
},
{
icon: Monitor,
title: "UI/UX Design",
description: "Creating intuitive and engaging user interfaces for optimal user experience",
features: ["User research", "Wireframing", "Prototyping", "Usability testing"]
},
{
icon: Server,
title: "IT Infrastructure",
description: "Robust IT infrastructure setup and management for seamless operations",
features: ["Network setup", "Server management", "System monitoring", "Backup solutions"]
},
{
icon: Cloud,
title: "Cloud Solutions",
description: "Scalable cloud services to enhance your business flexibility and growth",
features: ["Cloud migration", "Cloud storage", "Hybrid solutions", "Cloud security"]
},
{
icon: Shield,
title: "Cybersecurity",
description: "Advanced security measures to protect your digital assets",
features: ["Security audits", "Threat assessment", "Data protection", "Compliance management"]
}
]

const benefits = [
"Experienced IT professionals with industry expertise",
"Cutting-edge technology solutions for modern challenges",
"Scalable services that grow with your business",
"24/7 technical support and maintenance",
"Cost-effective solutions with measurable ROI",
"Proven track record with successful implementations"
]

return (
<div>

  <section className="pt-32 pb-20 bg-gradient-subtle">
    <div className="container mx-auto px-4">
      <div className={`text-center mb-16 ${fadeInUp}`}>
        <h1 className="text-4xl md:text-6xl font-bold text-blue-600 mb-6">
          IT <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Services</span>
        </h1>
        <p className="text-xl text-blue-600 max-w-3xl mx-auto mb-6">
          Comprehensive IT solutions to empower your business with technology.
        </p>
        <p className="text-xl text-cyan-400 max-w-3xl mx-auto mb-6">
          We provide complete IT solutions including software development, cloud services, infrastructure, and cybersecurity.
          Our expert team delivers reliable, scalable, and tailored solutions to match your business needs.
          Boost your business performance with secure, innovative, and future-ready IT services.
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
          Our IT Services
        </h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
          Technology solutions designed to drive your business forward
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
          Why Choose Our IT Services
        </h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
          Experience the difference with our expert IT solutions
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
  
</div>


);
};

export default ITServices;