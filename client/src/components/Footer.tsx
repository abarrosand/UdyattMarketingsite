import { motion } from "framer-motion";
import { MessageCircle, Instagram, Linkedin, Mail, Phone } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Brand */}
          <motion.div 
            className="flex flex-col items-center md:items-start"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-4">
              <Logo className="mr-3" />
              <span className="font-playfair text-2xl font-semibold text-[#7f1d1d]">Udyatt</span>
            </div>
            <p className="text-gray-600 text-center md:text-left max-w-xs">
              Assessoria de vendas e marketing focada em resultados e aumento de faturamento da sua empresa.
            </p>
          </motion.div>

          {/* Contact Information */}
          <motion.div 
            className="flex flex-col items-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-lg mb-4 text-[#181818]">Contato</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <Mail className="text-[#7f1d1d] mr-3" size={20} />
                <a 
                  href="mailto:contato@udyatt.com.br" 
                  className="text-gray-600 hover:text-[#7f1d1d] transition-colors"
                >
                  contato@udyatt.com.br
                </a>
              </div>
              <div className="flex items-center">
                <Phone className="text-[#7f1d1d] mr-3" size={20} />
                <a 
                  href="tel:+551151983821" 
                  className="text-gray-600 hover:text-[#7f1d1d] transition-colors"
                >
                  +55 11 5198-3821
                </a>
              </div>
            </div>
          </motion.div>

          {/* Social Media and Copyright */}
          <motion.div 
            className="flex flex-col items-center md:items-end"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-lg mb-4 text-[#181818] ml-[35px] mr-[35px]">Siga-nos</h4>
            <div className="flex space-x-4 mb-6">
              <a 
                href="https://wa.link/0qopcx" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-[#7f1d1d] transition-colors p-2 rounded-full hover:bg-gray-100"
                aria-label="WhatsApp"
              >
                <MessageCircle size={24} />
              </a>
              <a 
                href="https://www.instagram.com/udyatt" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-[#7f1d1d] transition-colors p-2 rounded-full hover:bg-gray-100"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
              <a 
                href="https://www.linkedin.com/company/udyatt" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-[#7f1d1d] transition-colors p-2 rounded-full hover:bg-gray-100"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
            </div>
          </motion.div>
        </div>
        
        {/* Copyright */}
        <motion.div 
          className="border-t border-gray-200 mt-12 pt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-600">&copy; 2025 Udyatt. Todos os direitos reservados.</p>
        </motion.div>
      </div>
    </footer>
  );
}