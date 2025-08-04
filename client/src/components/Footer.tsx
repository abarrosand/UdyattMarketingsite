import Logo from "./Logo";
import { motion } from "framer-motion";
import { Facebook, Instagram } from "lucide-react";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-foreground text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-6">
              <Logo className="mr-3" />
              <span className="font-playfair text-2xl font-semibold text-orange-500">Udyatt</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Estratégias de marketing focadas em vendas e ROI para empresas visionárias.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/udyattmarketing" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-gray-800"
              >
                <Facebook size={24} />
              </a>
              <a 
                href="https://www.instagram.com/udyatt" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-gray-800"
              >
                <Instagram size={24} />
              </a>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-lg mb-4">Serviços</h4>
            <ul className="space-y-2 text-gray-400">
              <li><button onClick={() => scrollToSection("services")} className="hover:text-white transition-colors">Gestão de ADS</button></li>
              <li><button onClick={() => scrollToSection("services")} className="hover:text-white transition-colors">Sales Training</button></li>
              <li><button onClick={() => scrollToSection("services")} className="hover:text-white transition-colors">Sales Funnels</button></li>
              <li><button onClick={() => scrollToSection("services")} className="hover:text-white transition-colors">Lead Generation</button></li>
              <li><button onClick={() => scrollToSection("services")} className="hover:text-white transition-colors">Social Media</button></li>
              <li><button onClick={() => scrollToSection("services")} className="hover:text-white transition-colors">Website de Vendas</button></li>
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-lg mb-4">Empresa</h4>
            <ul className="space-y-2 text-gray-400">
              <li><button onClick={() => scrollToSection("about")} className="hover:text-white transition-colors">Por que escolher</button></li>
              <li><button onClick={() => scrollToSection("contact")} className="hover:text-white transition-colors">Contato</button></li>
              <li><button className="hover:text-white transition-colors">Termos de Serviço</button></li>
              <li><button className="hover:text-white transition-colors">Política de Privacidade</button></li>
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-lg mb-4">Contato</h4>
            <div className="space-y-2 text-gray-400 mb-6">
              <p>Contato@udyatt.com.br</p>
              <p>+55 11 5198-3821</p>
              <p>www.udyatt.com.br</p>
            </div>
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/udyattmarketing" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-gray-800"
              >
                <Facebook size={20} />
              </a>
              <a 
                href="https://www.instagram.com/udyatt" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-gray-800"
              >
                <Instagram size={20} />
              </a>
            </div>
          </motion.div>
        </div>
        
        <motion.div 
          className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row justify-center items-center space-y-2 md:space-y-0 md:space-x-8 mb-4">
            <button className="hover:text-white transition-colors">Termos de Serviço</button>
            <button className="hover:text-white transition-colors">Política de Privacidade</button>
          </div>
          <p>&copy; 2025 Udyatt Marketing. Todos os direitos reservados.</p>
        </motion.div>
      </div>
    </footer>
  );
}
