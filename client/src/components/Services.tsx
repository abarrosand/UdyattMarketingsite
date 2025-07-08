import { motion } from "framer-motion";
import { 
  Megaphone, 
  GraduationCap, 
  Filter, 
  Zap, 
  Share2, 
  Globe,
  Check
} from "lucide-react";

const services = [
  {
    icon: Megaphone,
    title: "Gestão de ADS",
    description: "Campanhas premium no Google Ads, Meta e TikTok. Maximizamos seu ROI com estratégias data-driven e criativas impactantes.",
    features: ["Google Ads Premium", "Meta Ads Avançado", "TikTok Ads Estratégico"]
  },
  {
    icon: GraduationCap,
    title: "Sales Training",
    description: "Treinamentos exclusivos para transformar sua equipe em máquinas de vendas. Metodologias comprovadas e resultados mensuráveis.",
    features: ["Metodologia Proprietária", "Coaching Individual", "Acompanhamento Contínuo"]
  },
  {
    icon: Filter,
    title: "Sales Funnels",
    description: "Funis de vendas otimizados que convertem visitantes em clientes fiéis. Automação inteligente e experiências personalizadas.",
    features: ["Funis Automatizados", "CRM Integrado", "Analytics Avançado"]
  },
  {
    icon: Zap,
    title: "Sales Fluxes",
    description: "Fluxos de vendas inteligentes que nutrem leads e aceleram conversões. Estratégias multicanal para resultados exponenciais.",
    features: ["Automação Multicanal", "Segmentação Avançada", "Otimização Contínua"]
  },
  {
    icon: Share2,
    title: "Social Media",
    description: "Gestão premium de redes sociais com conteúdo estratégico e engajamento autêntico. Construa uma marca forte e influente.",
    features: ["Conteúdo Estratégico", "Gestão de Comunidade", "Influencer Marketing"]
  },
  {
    icon: Globe,
    title: "Website Premium",
    description: "Websites de alta performance com design impecável e funcionalidades avançadas. Sua presença digital nunca foi tão poderosa.",
    features: ["Design Responsivo", "SEO Otimizado", "Performance Máxima"]
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
            Nossos <span className="text-primary">Serviços</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Soluções completas e personalizadas para elevar sua presença digital ao próximo nível
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="group bg-accent rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="text-2xl text-primary" size={32} />
              </div>
              <h3 className="font-playfair text-2xl font-semibold mb-4 text-foreground">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6">
                {service.description}
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <Check className="text-primary mr-2" size={16} />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
