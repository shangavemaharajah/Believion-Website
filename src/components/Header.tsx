import { Button } from "@/components/ui/button";
import { Menu, Phone, X, ChevronDown } from "lucide-react";
import { fadeInDown } from "@/components/ui/motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import logo from "../assets/a01da78b-e2a6-4368-8a64-bfa852bbf915.jpg";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header
      className={`fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50 ${fadeInDown}`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div
            className="flex items-center space-x-2 hover-scale cursor-pointer"
            onClick={() => navigate("/")}
          >
            <img
              src={logo}
              alt="Believion Logo"
              className="h-12 w-12 md:h-16 md:w-16"
            />
            <span className="text-lg md:text-xl font-bold text-blue-600">
              Believion
            </span>
          </div>

          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center text-gray-800 hover:text-blue-600 transition-colors hover-scale text-sm md:text-base">
                Services <ChevronDown className="ml-1 h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <a href="/immigration-services" className="w-full">
                    Immigration Services
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <a href="/it-services" className="w-full">
                    IT Services
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <a
              href="/country"
              className="text-gray-800 hover:text-blue-600 transition-colors hover-scale text-sm md:text-base"
            >
              Countries
            </a>
            <a
              href="/about"
              className="text-gray-800 hover:text-blue-600 transition-colors hover-scale text-sm md:text-base"
            >
              About
            </a>
            <a
              href="/contact"
              className="text-gray-800 hover:text-blue-600 transition-colors hover-scale text-sm md:text-base"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center space-x-2 md:space-x-4">
            <div className="hidden md:flex items-center space-x-2 text-sm text-gray-600 hover-scale">
              <Phone className="h-4 w-4 text-blue-600" />
              <span className="text-gray-800 text-sm md:text-base">
                +94 74 080 4612
              </span>
            </div>
            <Button
              variant="professional"
              size="sm"
              className="hidden md:block hover-scale text-sm"
              onClick={() => navigate("/contact")}
            >
              Free Consultation
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden hover-scale"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4">
            <div className="flex flex-col space-y-4">
              <div className="flex flex-col space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-gray-800 py-2 text-base">Services</span>
                  <ChevronDown className="h-4 w-4 text-gray-800" />
                </div>
                <div className="ml-4 flex flex-col space-y-2">
                  <a
                    href="/immigration-services"
                    className="text-gray-800 hover:text-blue-600 transition-colors hover-scale py-2 text-base"
                  >
                    Immigration Services
                  </a>
                  <a
                    href="/it-services"
                    className="text-gray-800 hover:text-blue-600 transition-colors hover-scale py-2 text-base"
                  >
                    IT Services
                  </a>
                </div>
              </div>
              <a
                href="/immigration-services"
                className="text-gray-800 hover:text-blue-600 transition-colors hover-scale py-2 text-base"
              >
                Immigration
              </a>
              <a
                href="/it-services"
                className="text-gray-800 hover:text-blue-600 transition-colors hover-scale py-2 text-base"
              >
                IT Services
              </a>
              <a
                href="/country"
                className="text-gray-800 hover:text-blue-600 transition-colors hover-scale py-2 text-base"
              >
                Countries
              </a>
              <a
                href="/about"
                className="text-gray-800 hover:text-blue-600 transition-colors hover-scale py-2 text-base"
              >
                About
              </a>
              <a
                href="/contact"
                className="text-gray-800 hover:text-blue-600 transition-colors hover-scale py-2 text-base"
              >
                Contact
              </a>
              <div className="flex items-center space-x-2 pt-2">
                <Phone className="h-4 w-4 text-blue-600" />
                <span className="text-gray-800">+94 74 080 4612</span>
              </div>
              <Button
                variant="professional"
                size="sm"
                className="w-full hover-scale"
              >
                Free Consultation
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
