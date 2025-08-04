import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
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
        <div className="flex justify-between items-center h-20">
          <motion.div 
            className="flex items-center cursor-pointer"
            whileHover={{ scale: 1.05 }}
            onClick={() => scrollToSection("hero")}
          >
            <Logo className="mr-4" size={48} />
            <span className="font-playfair font-bold text-red-900 ml-[-11px] mr-[-11px] text-[32px]">Udyatt</span>
          </motion.div>
          
          <div className="hidden md:flex items-center space-x-10">
            <button 
              onClick={() => scrollToSection("services")}
              className="text-red-900 hover:text-red-800 transition-colors text-lg font-medium"
            >
              Serviços
            </button>
            <button 
              onClick={() => scrollToSection("about")}
              className="text-red-900 hover:text-red-800 transition-colors text-lg font-medium"
            >
              Por que escolher
            </button>
            <Button 
              onClick={() => scrollToSection("contact")}
              className="bg-red-900 hover:bg-red-800 text-white px-8 py-3 rounded-full transition-colors text-lg font-medium"
            >
              Contato
            </Button>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden text-white hover:text-white/80"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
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
              className="w-full bg-red-900 hover:bg-red-800 text-white py-3 text-lg font-medium"
            >
              Contato
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
