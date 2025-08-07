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
    title: "Análise estratégica profunda",
    description: "Entramos na operação com olhar clínico e inteligência analítica. Mapeamos gargalos, perdas de oportunidade e pontos críticos que impedem o crescimento.",
    features: ["Google Ads Otimizado", "Meta Ads Performance", "TikTok Ads Estratégico"]
  },
  {
    icon: GraduationCap,
    title: "Sales Training",
    description: "Treinamentos para equipes de vendas com foco em conversão e fechamento. Metodologias comprovadas para maximizar resultados.",
    features: ["Técnicas de Fechamento", "Processo de Vendas", "Métricas de Performance"]
  },
  {
    icon: Filter,
    title: "Sales Funnels",
    description: "Funis de vendas otimizados para converter leads em clientes. Automação inteligente com foco em ROI e escalabilidade.",
    features: ["Funis de Conversão", "Automação de Vendas", "Otimização de ROI"]
  },
  {
    icon: Zap,
    title: "Lead Generation",
    description: "Estratégias avançadas para gerar leads qualificados. Campanhas multicanal com foco em prospects prontos para compra.",
    features: ["Leads Qualificados", "Segmentação Avançada", "Nurturing Estratégico"]
  },
  {
    icon: Share2,
    title: "Social Media",
    description: "Gestão estratégica de redes sociais focada em vendas. Conteúdo que engaja e converte seguidores em clientes.",
    features: ["Conteúdo de Vendas", "Engajamento Estratégico", "Conversão Social"]
  },
  {
    icon: Globe,
    title: "Website de Vendas",
    description: "Landing pages e websites otimizados para conversão. Design focado em vendas com alta performance e experiência do usuário.",
    features: ["Landing Pages", "Otimização de Conversão", "UX Focado em Vendas"]
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6 text-[#171717]">
            O que fazemos <span className="text-[#7f1d1d]">por você</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Soluções estratégicas focadas em vendas e ROI. Cada serviço é projetado para maximizar seus resultados comerciais.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="group bg-accent dark:bg-gray-800 rounded-2xl p-8 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 hover:scale-105 text-[#181818]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="text-2xl text-primary" size={32} />
              </div>
              <h3 className="font-playfair text-2xl font-semibold mb-4 text-primary">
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
