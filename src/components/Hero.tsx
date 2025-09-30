import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import heroImage from "@/assets/hero-consultation.jpg";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { fadeInLeft, fadeInRight } from "@/components/ui/motion";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="mt-5 relative min-h-screen flex items-center overflow-hidden bg-white dark:bg-neutral-950">
      {/* Background Gradient & Animated Paths */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-hero opacity-5"></div>
      </div>

      {/* Hero Content */}
      <div className="container mx-auto px-4 pt-16 md:pt-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side */}
          <div className={`space-y-6 lg:space-y-8 ${fadeInLeft}`}>
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-blue-600 leading-tight">
                Your Gateway to
                <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                  {" "}
                  European{" "}
                </span>
                Education,
                <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                  {" "}
                  Immigration,{" "}
                </span>
                <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                  {" "}
                  IT,{" "}
                </span>
                <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
                  {" "}
                  BPO{" "}
                </span>
                Services
              </h1>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                Expert visa consultation for studying in Germany, UK, Latvia and
                France. We've helped over 1,000 students achieve their European
                education dreams. Additionally, we provide top-notch IT and BPO
                services to global clients.
              </p>
            </div>

            <div className="space-y-3">
              {[
                "99% visa success rate",
                "Expert guidance for 4 top destinations",
                "End-to-end application support",
                "5+ years of IT service excellence",
                "10+ IT projects delivered",
                "5+ years of BPO service excellence",
                "99% customer retention rate",
              ].map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-gray-800 text-base md:text-lg">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="hero"
                size="lg"
                className="group hover-scale text-sm md:text-base"
                onClick={() => navigate("/contact")}
              >
                Start Your Journey
                <ArrowRight className="h-4 w-4 md:h-5 md:w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="hover-scale border-blue-600 text-blue-600 bg-white
             hover:bg-blue-700 hover:text-white transition-colors text-sm md:text-base"
                onClick={() => navigate("/services")}
              >
                Book Free Consultation
              </Button>
            </div>
          </div>

          {/* Right Side */}
          <div className={`relative ${fadeInRight}`}>
            <div className="absolute inset-0 bg-gradient-hero rounded-xl lg:rounded-2xl transform rotate-3 opacity-10"></div>
            <img
              src={heroImage}
              alt="Students pursuing European education opportunities"
              className="relative rounded-xl lg:rounded-2xl shadow-elegant w-full h-auto object-cover hover-lift"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
