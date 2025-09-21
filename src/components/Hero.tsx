import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle } from "lucide-react"
import heroImage from "@/assets/hero-consultation.jpg"

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-subtle overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero opacity-5"></div>
      
      <div className="container mx-auto px-4 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-navy leading-tight">
                Your Gateway to 
                <span className="bg-gradient-accent bg-clip-text text-transparent"> European </span>
                Education
              </h1>
               <p className="text-xl text-muted-foreground leading-relaxed">
                 Expert visa consultation for studying in Germany, UK, and France. 
                 We've helped over 1,000 students achieve their European education dreams.
               </p>
            </div>
            
            <div className="space-y-3">
              {[
                "99% visa success rate",
                "Expert guidance for 3 top destinations", 
                "End-to-end application support"
              ].map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" className="group">
                Start Your Journey
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                Book Free Consultation
              </Button>
            </div>
            
             <div className="flex items-center space-x-8 pt-4">
               <div className="text-center">
                 <div className="text-2xl font-bold text-navy">1000+</div>
                 <div className="text-sm text-muted-foreground">Students Helped</div>
               </div>
               <div className="text-center">
                 <div className="text-2xl font-bold text-navy">99%</div>
                 <div className="text-sm text-muted-foreground">Success Rate</div>
               </div>
               <div className="text-center">
                 <div className="text-2xl font-bold text-navy">5</div>
                 <div className="text-sm text-muted-foreground">Years Experience</div>
               </div>
             </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-hero rounded-2xl transform rotate-3 opacity-10"></div>
            <img 
              src={heroImage} 
              alt="Students pursuing European education opportunities"
              className="relative rounded-2xl shadow-elegant w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero