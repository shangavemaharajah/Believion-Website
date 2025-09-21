import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-navy mb-4">
            Start Your Journey Today
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get in touch for a free consultation and take the first step towards your European education
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <Card className="border-2 border-accent/20 shadow-card">
              <CardHeader>
                <CardTitle className="text-2xl text-navy">Contact Information</CardTitle>
                <CardDescription>Reach out to our expert consultants</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-gradient-accent rounded-lg">
                    <Phone className="h-5 w-5 text-white" />
                  </div>
                   <div>
                     <div className="font-semibold text-navy">Phone</div>
                     <div className="text-muted-foreground">+94 76 273 0770</div>
                   </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-gradient-accent rounded-lg">
                    <Mail className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-navy">Email</div>
                    <div className="text-muted-foreground">info@believion.com</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-gradient-accent rounded-lg">
                    <MapPin className="h-5 w-5 text-white" />
                  </div>
                   <div>
                     <div className="font-semibold text-navy">Address</div>
                     <div className="text-muted-foreground">Main Street, Kalmunai - 02</div>
                   </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-gradient-accent rounded-lg">
                    <Clock className="h-5 w-5 text-white" />
                  </div>
                   <div>
                     <div className="font-semibold text-navy">Office Hours</div>
                     <div className="text-muted-foreground">Mon-Fri: 9:00 AM - 5:00 PM</div>
                   </div>
                </div>
              </CardContent>
            </Card>
            
            <div className="bg-gradient-hero rounded-xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Why Choose Believion?</h3>
              <ul className="space-y-3">
                 <li className="flex items-center space-x-3">
                   <div className="w-2 h-2 bg-gold rounded-full"></div>
                   <span>5 years of experience</span>
                 </li>
                 <li className="flex items-center space-x-3">
                   <div className="w-2 h-2 bg-gold rounded-full"></div>
                   <span>1000+ successful visa applications</span>
                 </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-gold rounded-full"></div>
                  <span>Expert knowledge of European systems</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-gold rounded-full"></div>
                  <span>Personalized guidance for each student</span>
                </li>
              </ul>
            </div>
          </div>
          
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="text-2xl text-navy">Free Consultation</CardTitle>
              <CardDescription>Fill out the form below and we'll get back to you within 24 hours</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-navy mb-2 block">First Name</label>
                  <Input placeholder="John" />
                </div>
                <div>
                  <label className="text-sm font-medium text-navy mb-2 block">Last Name</label>
                  <Input placeholder="Doe" />
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium text-navy mb-2 block">Email</label>
                <Input type="email" placeholder="john@example.com" />
              </div>
              
              <div>
                <label className="text-sm font-medium text-navy mb-2 block">Phone Number</label>
                <Input placeholder="+44 7XXX XXXXXX" />
              </div>
              
              <div>
                <label className="text-sm font-medium text-navy mb-2 block">Preferred Country</label>
                <select className="w-full p-3 border border-border rounded-md bg-background">
                  <option>Select a country</option>
                  <option>Germany</option>
                  <option>United Kingdom</option>
                  <option>France</option>
                  <option>Other/Multiple</option>
                </select>
              </div>
              
              <div>
                <label className="text-sm font-medium text-navy mb-2 block">Message</label>
                <Textarea placeholder="Tell us about your educational goals and any specific questions you have..." className="min-h-[120px]" />
              </div>
              
              <Button variant="hero" size="lg" className="w-full">
                Book Free Consultation
              </Button>
              
              <p className="text-xs text-muted-foreground text-center">
                By submitting this form, you agree to our privacy policy and terms of service.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

export default Contact