import { motion } from "framer-motion";
import { ArrowRight, Play, CheckCircle, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroStudents from "@/assets/istockphoto-1436430810-612x612.jpg";
import europeCities from "@/assets/big-ben-london-clock-tower-uk-thames-river-85419623.webp";
import itServices from "@/assets/istockphoto-526258817-612x612.jpg";
import bpoServices from "@/assets/istockphoto-486585530-612x612.jpg";

const floatingImages = [
  { src: heroStudents, className: "w-48 h-32 top-[15%] left-[5%] rotate-[-8deg]", delay: 0 },
  { src: europeCities, className: "w-40 h-28 top-[10%] right-[8%] rotate-[5deg]", delay: 0.2 },
  { src: itServices, className: "w-44 h-30 bottom-[25%] left-[3%] rotate-[6deg]", delay: 0.4 },
  { src: bpoServices, className: "w-36 h-24 bottom-[20%] right-[5%] rotate-[-4deg]", delay: 0.6 },
];

const stats = [
  { value: "99%", label: "Visa Success Rate" },
  { value: "500+", label: "Students Placed" },
  { value: "5+", label: "Years Experience" },
  { value: "10+", label: "Countries" },
];

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen pt-20 lg:pt-24 overflow-hidden">
      {/* Background with floating images */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background">
        {floatingImages.map((img, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.6, scale: 1 }}
            transition={{ delay: img.delay + 0.5, duration: 0.8 }}
            className={`absolute ${img.className} hidden lg:block`}
          >
            <motion.img
              src={img.src}
              alt=""
              className="w-full h-full object-cover rounded-2xl shadow-card"
              animate={{
                y: [0, -15, 0],
                rotate: [0, 2, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.5,
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-5rem)] text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8"
          >
            <Star className="w-4 h-4 text-primary fill-primary" />
            <span className="text-sm font-medium text-primary">Launching 2025: Your Global Future</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-display text-4xl md:text-5xl lg:text-7xl font-bold text-blue-600 max-w-4xl leading-tight"
          >
            Transforming Dreams
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">into Reality.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-6 text-lg md:text-xl text-cyan-400 max-w-2xl"
          >
            A fresh, digital-first consultancy for global education, migration, IT & BPO solutions. 
            No legacy bias. No hidden agendas. Just pure strategy.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 mt-10"
          >
            <a href="/contact" className="inline-block">
              <Button variant="default" size="lg" className="group">
                Start Your Journey
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </a>
            <Button variant="outline" size="lg" className="group">
              <Play className="w-4 h-4" />
              Our Vision
            </Button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-6 mt-12"
          >
            {[
              "Expert guidance for top European destinations",
              "End-to-end application support",
              "5+ years of IT & BPO excellence",
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle className="w-4 h-4 text-primary" />
                <span>{item}</span>
              </div>
            ))}
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 lg:mt-20"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-display font-bold text-blue-600">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
