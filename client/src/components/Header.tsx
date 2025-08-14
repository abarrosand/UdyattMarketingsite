import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Calendar } from "lucide-react";
import Logo from "./Logo";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? "bg-white/95 backdrop-blur-sm shadow-sm" : "bg-white/90 backdrop-blur-sm"
    }`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 text-[#181818]">
          <motion.div 
            className="flex items-center cursor-pointer"
            whileHover={{ scale: 1.05 }}
            onClick={() => scrollToSection("hero")}
          >
            <Logo className="mr-4" size={48} />
            <span className="font-playfair font-bold text-red-900 text-[32px] ml-[-9px] mr-[-9px]">Udyatt</span>
          </motion.div>
          
          <div className="hidden md:flex items-center space-x-10">
            <button 
              onClick={() => scrollToSection("services")}
              className="hover:text-red-800 transition-colors text-lg font-medium text-[#7f1d1d]"
            >
              Serviços
            </button>
            <button 
              onClick={() => scrollToSection("about")}
              className="hover:text-red-800 transition-colors text-lg font-medium text-[#7f1d1d]"
            >
              Por que escolher
            </button>
            <Button 
              onClick={() => scrollToSection("contact")}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-10 hover:bg-red-800 text-white px-8 py-3 rounded-full transition-colors text-lg font-medium bg-[#7f1d1d]"
            >
              Contato
            </Button>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden text-[#7f1d1d] hover:text-red-800"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>
        
        {/* Header tagline and CTA button */}
        <div className="hidden md:block pb-4 text-center">
          <p className="text-sm text-gray-600 mb-3">
            Geramos crescimento sustentável através de estratégias personalizadas
          </p>
          <Button 
            onClick={() => window.open("https://wa.link/0qopcx", "_blank")}
            className="bg-[#7f1d1d] hover:bg-red-800 text-white px-6 py-2 rounded-full font-semibold transition-colors inline-flex items-center text-sm"
          >
            <Calendar className="mr-2" size={16} />
            Falar com um especialista
          </Button>
        </div>
      </nav>
      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-t border-gray-300 px-4 py-6 space-y-6"
          >
            <button 
              onClick={() => scrollToSection("services")}
              className="block w-full text-left text-red-900 hover:text-red-800 transition-colors py-3 text-lg font-medium"
            >
              Serviços
            </button>
            <button 
              onClick={() => scrollToSection("about")}
              className="block w-full text-left text-red-900 hover:text-red-800 transition-colors py-3 text-lg font-medium"
            >
              Por que escolher
            </button>
            <Button 
              onClick={() => scrollToSection("contact")}
              className="w-full bg-red-900 hover:bg-red-800 text-white py-3 text-lg font-medium mb-4"
            >
              Contato
            </Button>
            <Button 
              onClick={() => window.open("https://wa.link/0qopcx", "_blank")}
              className="w-full bg-[#7f1d1d] hover:bg-red-800 text-white py-3 text-lg font-medium inline-flex items-center justify-center"
            >
              <Calendar className="mr-2" size={18} />
              Falar com um especialista
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
