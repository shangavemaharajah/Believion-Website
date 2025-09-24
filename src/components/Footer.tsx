import { Globe, Mail, Phone, MapPin } from "lucide-react"
import { fadeInUp } from "@/components/ui/motion"

const Footer = () => {
  return (
    <footer className="bg-blue-600 text-white">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 animate-stagger">
          <div className={`space-y-4 ${fadeInUp}`}>
            <div className="flex items-center space-x-2 hover-scale">
              <Globe className="h-6 w-6 md:h-8 md:w-8 text-cyan-400" />
              <span className="text-lg md:text-xl font-bold">Believion</span>
            </div>
             <p className="text-gray-300 text-sm md:text-base">
               Your trusted partner for European student visa consultation with 5 years of experience and 100% scholarship opportunities.
             </p>
            <div className="flex space-x-3 md:space-x-4">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-cyan-400/20 rounded-full flex items-center justify-center hover:bg-cyan-400/30 transition-colors cursor-pointer hover-scale">
                <span className="text-cyan-400 font-bold text-sm md:text-base">f</span>
              </div>
              <div className="w-8 h-8 md:w-10 md:h-10 bg-cyan-400/20 rounded-full flex items-center justify-center hover:bg-cyan-400/30 transition-colors cursor-pointer hover-scale">
                <span className="text-cyan-400 font-bold text-sm md:text-base">in</span>
              </div>
              <div className="w-8 h-8 md:w-10 md:h-10 bg-cyan-400/20 rounded-full flex items-center justify-center hover:bg-cyan-400/30 transition-colors cursor-pointer hover-scale">
                <span className="text-cyan-400 font-bold text-sm md:text-base">@</span>
              </div>
            </div>
          </div>
          
          <div className={fadeInUp}>
            <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4 text-cyan-400">Countries</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors hover-scale text-sm">Germany Visa</a></li>
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors hover-scale text-sm">UK Visa</a></li>
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors hover-scale text-sm">France Visa</a></li>
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors hover-scale text-sm">Compare Options</a></li>
            </ul>
          </div>
          
          <div className={fadeInUp}>
            <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4 text-cyan-400">Services</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors hover-scale text-sm">Visa Consultation</a></li>
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors hover-scale text-sm">Document Preparation</a></li>
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors hover-scale text-sm">University Selection</a></li>
              <li><a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors hover-scale text-sm">Interview Prep</a></li>
            </ul>
          </div>
          
          <div className={fadeInUp}>
            <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4 text-cyan-400">Contact Info</h3>
            <ul className="space-y-3">
               <li className="flex items-center space-x-2 hover-scale">
                 <Phone className="h-4 w-4 text-cyan-400" />
                 <span className="text-gray-300 text-sm">+94 76 273 0770</span>
               </li>
              <li className="flex items-center space-x-2 hover-scale">
                <Mail className="h-4 w-4 text-cyan-400" />
                <span className="text-gray-300 text-sm">info@believion.com</span>
              </li>
               <li className="flex items-center space-x-2 hover-scale">
                 <MapPin className="h-4 w-4 text-cyan-400" />
                 <span className="text-gray-300 text-sm">Kalmunai - 02</span>
               </li>
            </ul>
          </div>
        </div>
        
        <div className={`border-t border-cyan-400/30 mt-8 md:mt-12 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center ${fadeInUp}`}>
          <p className="text-gray-300 text-xs md:text-sm">
            © 2024 Believion. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-4 md:mt-0">
            <a href="#" className="text-gray-300 hover:text-cyan-400 text-xs md:text-sm transition-colors hover-scale">Privacy Policy</a>
            <a href="#" className="text-gray-300 hover:text-cyan-400 text-xs md:text-sm transition-colors hover-scale">Terms of Service</a>
            <a href="#" className="text-gray-300 hover:text-cyan-400 text-xs md:text-sm transition-colors hover-scale">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer