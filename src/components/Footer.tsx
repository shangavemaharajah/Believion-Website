import { Globe, Mail, Phone, MapPin } from "lucide-react"

const Footer = () => {
  return (
    <footer className="bg-navy text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Globe className="h-8 w-8 text-gold" />
              <span className="text-xl font-bold">Believion</span>
            </div>
             <p className="text-gray-300">
               Your trusted partner for European student visa consultation with 5 years of experience and 100% scholarship opportunities.
             </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center hover:bg-gold/30 transition-colors cursor-pointer">
                <span className="text-gold font-bold">f</span>
              </div>
              <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center hover:bg-gold/30 transition-colors cursor-pointer">
                <span className="text-gold font-bold">in</span>
              </div>
              <div className="w-10 h-10 bg-gold/20 rounded-full flex items-center justify-center hover:bg-gold/30 transition-colors cursor-pointer">
                <span className="text-gold font-bold">@</span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gold">Countries</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-gold transition-colors">Germany Visa</a></li>
              <li><a href="#" className="text-gray-300 hover:text-gold transition-colors">UK Visa</a></li>
              <li><a href="#" className="text-gray-300 hover:text-gold transition-colors">France Visa</a></li>
              <li><a href="#" className="text-gray-300 hover:text-gold transition-colors">Compare Options</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gold">Services</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-gold transition-colors">Visa Consultation</a></li>
              <li><a href="#" className="text-gray-300 hover:text-gold transition-colors">Document Preparation</a></li>
              <li><a href="#" className="text-gray-300 hover:text-gold transition-colors">University Selection</a></li>
              <li><a href="#" className="text-gray-300 hover:text-gold transition-colors">Interview Prep</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gold">Contact Info</h3>
            <ul className="space-y-3">
               <li className="flex items-center space-x-2">
                 <Phone className="h-4 w-4 text-gold" />
                 <span className="text-gray-300">+94 76 273 0770</span>
               </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-gold" />
                <span className="text-gray-300">info@believion.com</span>
              </li>
               <li className="flex items-center space-x-2">
                 <MapPin className="h-4 w-4 text-gold" />
                 <span className="text-gray-300">Kalmunai - 02</span>
               </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-navy-light mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Believion. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-gold text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-gold text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-gold text-sm transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer