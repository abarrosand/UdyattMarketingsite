import { motion } from "framer-motion";
import { Target, TrendingUp, Users, Zap } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: Target,
      title: "Método estratégico",
      description: "Aplicamos um método 100% imerso em vendas usando Exploração, Lapidação, Escala e Extração que garantirá aumento de receita e fluxo de caixa"
    },
    {
      icon: TrendingUp,
      title: "Estratégia sob medida",
      description: "Nada de fórmulas prontas. Diagnóstico, planejamento e o serviço que apresentamos é exclusivamente para o sua empresa."
    },
    {
      icon: Users,
      title: "Recompra Inteligente",
      description: "Não basta vender uma vez. Criamos um plano para que seus clientes voltem, comprem mais e se tornem defensores da sua marca."
    },
    {
      icon: Zap,
      title: "Mais faturamento, mais lucro",
      description: "Nosso objetivo é simples: gerar mais vendas, aumentar seu faturamento e colocar dinheiro no seu bolso."
    }
  ];

  return (
    <section id="about" className="py-20 bg-accent dark:bg-gray-800 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6 text-[#181818]">
            Por que escolher a <span className="text-primary">Udyatt</span>?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Focamos em vendas e resultados mensuráveis. Nossa abordagem estratégica garante que cada real investido gere retorno máximo.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="bg-white dark:bg-gray-700 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-1 hover:scale-105 text-[#7f1d1d]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-6 text-[#7f1d1d]">
                <feature.icon className="text-primary" size={32} />
              </div>
              <h3 className="font-playfair text-2xl font-semibold mb-4 text-[#7f1d1d]">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
