import { motion } from "framer-motion";
import { MessageCircle, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="flex flex-col md:flex-row justify-center items-center space-y-6 md:space-y-0 md:space-x-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Social Media Icons */}
          <div className="flex space-x-6">
            <a 
              href="https://wa.link/0qopcx" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#7f1d1d] transition-colors p-3 rounded-full hover:bg-gray-100"
              aria-label="WhatsApp"
            >
              <MessageCircle size={24} />
            </a>
            <a 
              href="https://www.instagram.com/udyatt" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#7f1d1d] transition-colors p-3 rounded-full hover:bg-gray-100"
              aria-label="Instagram"
            >
              <Instagram size={24} />
            </a>
            <a 
              href="https://www.linkedin.com/company/udyatt" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#7f1d1d] transition-colors p-3 rounded-full hover:bg-gray-100"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
          </div>
          
          {/* Copyright */}
          <div className="text-center text-gray-600">
            <p>&copy; 2025 Udyatt. Todos os direitos reservados.</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}