import { motion } from "framer-motion";
import { Award, Users, Globe, TrendingUp } from "lucide-react";

const achievements = [
  {
    icon: Award,
    value: "5+",
    label: "Years of Excellence",
    description: "Delivering exceptional services since 2019",
  },
  {
    icon: Users,
    value: "500+",
    label: "Students Placed",
    description: "Successful education placements in Europe",
  },
  {
    icon: Globe,
    value: "10+",
    label: "IT Projects",
    description: "Completed projects for global clients",
  },
  {
    icon: TrendingUp,
    value: "99%",
    label: "Customer Retention",
    description: "Clients who continue to trust us",
  },
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[hsl(var(--blue-eu))] font-semibold text-sm uppercase tracking-wider">About Us</span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">Believion?</span>
            </h2>
            <p className="text-muted-foreground text-lg mt-6 leading-relaxed">
              We specialize in student visa consultation, helping students to study in Germany, UK, France, 
              Latvia, and 10+ other European countries with 100% or partial scholarships.
            </p>
            <p className="text-muted-foreground text-lg mt-4 leading-relaxed">
              With over 500 students successfully placed, our visa process is transparent, simple, and 
              stress-free. Additionally, we provide innovative IT and BPO services to help businesses 
              achieve efficiency, growth, and digital transformation.
            </p>

            {/* Mini stats */}
            <div className="flex flex-wrap gap-8 mt-10">
              <div>
                <div className="text-4xl font-display font-bold text-[hsl(var(--blue-eu))]">99%</div>
                <div className="text-sm text-muted-foreground">Visa Success Rate</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-[hsl(var(--blue-eu))]">5+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-[hsl(var(--blue-eu))]">500+</div>
                <div className="text-sm text-muted-foreground">Happy Clients</div>
              </div>
            </div>
          </motion.div>

          {/* Achievement Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4 lg:gap-6"
          >
            {achievements.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card rounded-2xl p-6 hover-lift"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <item.icon className="w-6 h-6" />
                </div>
                <div className="text-3xl font-display font-bold text-foreground">{item.value}</div>
                <div className="text-sm font-semibold text-foreground mt-1">{item.label}</div>
                <div className="text-xs text-muted-foreground mt-2">{item.description}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
