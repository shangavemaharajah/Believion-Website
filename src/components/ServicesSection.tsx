import { motion } from "framer-motion";
import { GraduationCap, Code, Headphones, ArrowRight, FileText, Users, Globe, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import europeCities from "@/assets/big-ben-london-clock-tower-uk-thames-river-85419623.webp";
import itServices from "@/assets/istockphoto-526258817-612x612.jpg";
import bpoServices from "@/assets/istockphoto-486585530-612x612.jpg";

const services = [
  {
    id: "migration",
    icon: GraduationCap,
    title: "Migration Services",
    description: "Expert visa consultation and application support for your European education journey",
    image: europeCities,
    features: [
      { icon: FileText, text: "Visa application assistance" },
      { icon: Users, text: "Interview preparation" },
      { icon: Globe, text: "Pre-departure support" },
      { icon: Briefcase, text: "Document preparation" },
    ],
    color: "from-primary/20 to-accent/20",
  },
  {
    id: "it-services",
    icon: Code,
    title: "IT Services",
    description: "Comprehensive IT solutions for businesses and educational institutions",
    image: itServices,
    features: [
      { icon: Code, text: "Software development" },
      { icon: Globe, text: "System integration" },
      { icon: Briefcase, text: "IT consulting" },
      { icon: Users, text: "Technical support" },
    ],
    color: "from-accent/20 to-primary/20",
  },
  {
    id: "bpo-services",
    icon: Headphones,
    title: "BPO Services",
    description: "Business Process Outsourcing solutions tailored to your needs",
    image: bpoServices,
    features: [
      { icon: Headphones, text: "Customer support" },
      { icon: Briefcase, text: "Front & Back Office" },
      { icon: Users, text: "Knowledge Process Outsourcing" },
      { icon: FileText, text: "Data management" },
    ],
    color: "from-primary/20 to-accent/20",
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-24"
        >
          <span className="text-[hsl(var(--blue-eu))] font-semibold text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 text-blue-600">
            Comprehensive Solutions for Your{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Future</span>
          </h2>
          <p className="text-muted-foreground text-lg mt-6">
            From education and migration to IT and business solutions, we're your trusted partner for growth
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="space-y-20 lg:space-y-32">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              id={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1 }}
              className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className={`relative ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} rounded-3xl blur-3xl opacity-50`} />
                <motion.img
                  src={service.image}
                  alt={service.title}
                  className="relative rounded-3xl shadow-card w-full object-cover aspect-[4/3]"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {/* Content */}
              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary mb-6">
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-lg mt-4">{service.description}</p>

                {/* Features */}
                <div className="grid grid-cols-2 gap-4 mt-8">
                  {service.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                        <feature.icon className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-medium text-foreground">{feature.text}</span>
                    </div>
                  ))}
                </div>

                {service.id === "migration" && (
                  <a href="/migration-services" className="inline-block">
                    <Button variant="default" size="lg" className="mt-8 group">
                      Learn More
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </a>
                )}
                {service.id === "it-services" && (
                  <a href="/it-services" className="inline-block">
                    <Button variant="default" size="lg" className="mt-8 group">
                      Learn More
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </a>
                )}
                {service.id === "bpo-services" && (
                  <a href="/bpo-services" className="inline-block">
                    <Button variant="default" size="lg" className="mt-8 group">
                      Learn More
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
