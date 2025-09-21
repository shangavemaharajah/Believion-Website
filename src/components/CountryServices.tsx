import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, GraduationCap, MapPin } from "lucide-react"

const countries = [
  {
    name: "Germany",
    flag: "🇩🇪",
    visaType: "Student Visa",
    processingTime: "4-8 weeks",
    universities: "400+ Universities",
    tuitionRange: "100% FREE with Scholarships",
     highlights: ["100% scholarship opportunities", "Free tuition at public universities", "Post-study work opportunities", "Strong engineering programs"],
     requirements: ["Advance level 3 minimum pass", "IELTS 6.0 academic", "Blocked account (€11,208)", "Health insurance"]
  },
  {
    name: "United Kingdom", 
    flag: "🇬🇧",
    visaType: "Student Visa",
    processingTime: "3-6 weeks",
    universities: "130+ Universities",
     tuitionRange: "£10,000-45,000/year",
     highlights: ["World-renowned universities", "20-30% scholarship", "With IELTS and without IELTS", "World class recognition university"],
     requirements: ["OL or AL", "Financial proof", "English proficiency (optional)", "TB test (if applicable)"]
  },
  {
    name: "France",
    flag: "🇫🇷", 
    visaType: "Student Visa",
    processingTime: "2-4 weeks",
    universities: "300+ Universities",
    tuitionRange: "€170-15,000/year",
    highlights: ["Low tuition fees", "Cultural experience", "EU mobility"],
    requirements: ["Campus France registration", "Financial guarantee", "Academic documents", "French/English proficiency"]
  }
]

const CountryServices = () => {
  return (
    <section id="countries" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-navy mb-4">
            Choose Your Destination
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Specialized visa services for the top European study destinations
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {countries.map((country, index) => (
            <Card key={index} className="group hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 border-2 hover:border-gold/20">
              <CardHeader className="text-center pb-4">
                <div className="text-6xl mb-4">{country.flag}</div>
                <CardTitle className="text-2xl text-navy mb-2">{country.name}</CardTitle>
                <CardDescription className="text-base">
                  <Badge variant="secondary" className="mb-2">{country.visaType}</Badge>
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-accent" />
                    <span className="text-sm">{country.processingTime}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <GraduationCap className="h-4 w-4 text-accent" />
                    <span className="text-sm">{country.universities}</span>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-navy mb-2">Tuition Range</h4>
                  <p className="text-accent font-medium">{country.tuitionRange}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-navy mb-2">Key Highlights</h4>
                  <ul className="space-y-1">
                    {country.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground">• {highlight}</li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-navy mb-2">Requirements</h4>
                  <ul className="space-y-1">
                    {country.requirements.map((req, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground">• {req}</li>
                    ))}
                  </ul>
                </div>
                
                <Button variant="professional" className="w-full group">
                  Learn More About {country.name}
                  <MapPin className="h-4 w-4 group-hover:scale-110 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CountryServices