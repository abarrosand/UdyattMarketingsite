import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import backgroundImg from "@assets/Orange and Black Minimalist Creative Brief Presentation_1754337801057.jpg";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Desktop Version - Hidden on mobile */}
      <section 
        id="hero" 
        className="hidden md:flex relative min-h-screen items-center justify-center pt-20"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${backgroundImg})`
          }}
        />
        <div className="absolute inset-0 bg-black/20"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="h-48 md:h-56"></div>
          <motion.div 
            className="flex justify-center mt-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Button 
              onClick={() => window.open("https://wa.link/0qopcx", "_blank")}
              className="bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-colors inline-flex items-center text-lg"
            >
              <Calendar className="mr-2" size={20} />
              Falar com um especialista
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Mobile Version - Only visible on mobile */}
      <section 
        id="hero-mobile" 
        className="md:hidden relative min-h-screen flex items-center justify-center pt-20"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${backgroundImg})`
          }}
        />
        <div className="absolute inset-0 bg-black/40"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-6">
              <h1 className="font-playfair text-4xl font-bold text-white leading-tight">
                Transforme seu negócio em uma 
                <span className="block text-yellow-300">máquina de vendas</span>
              </h1>
              <p className="text-xl text-gray-200 max-w-lg mx-auto">
                Estratégias personalizadas que geram mais leads, aumentam conversões e multiplicam seu faturamento.
              </p>
            </div>
            
            <div className="space-y-4">
              <Button 
                onClick={() => window.open("https://wa.link/0qopcx", "_blank")}
                className="w-full bg-yellow-400 text-black px-8 py-4 rounded-full font-semibold hover:bg-yellow-300 transition-colors inline-flex items-center justify-center text-lg"
              >
                <Calendar className="mr-2" size={20} />
                Quero mais vendas agora
              </Button>
              
              <div className="text-center">
                <p className="text-gray-300 text-sm">
                  ⚡ Consultoria gratuita de 30 minutos
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
