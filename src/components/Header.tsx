import { Button } from "@/components/ui/button"
import { Menu, Globe, Phone } from "lucide-react"

const Header = () => {
  return (
    <header className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Globe className="h-8 w-8 text-navy" />
            <span className="text-xl font-bold text-navy">Believion</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-foreground hover:text-navy transition-colors">Services</a>
            <a href="#countries" className="text-foreground hover:text-navy transition-colors">Countries</a>
            <a href="#about" className="text-foreground hover:text-navy transition-colors">About</a>
            <a href="#contact" className="text-foreground hover:text-navy transition-colors">Contact</a>
          </nav>
          
          <div className="flex items-center space-x-4">
             <div className="hidden md:flex items-center space-x-2 text-sm text-muted-foreground">
               <Phone className="h-4 w-4" />
               <span>+94 76 273 0770</span>
             </div>
            <Button variant="professional" size="sm">
              Free Consultation
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header