import { motion } from "framer-motion";
import { Trophy, Users, TrendingUp } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: Trophy,
      title: "Resultados Comprovados",
      description: "Histórico de sucesso com ROI superior a 300%"
    },
    {
      icon: Users,
      title: "Equipe Especializada",
      description: "Profissionais certificados e experientes"
    },
    {
      icon: TrendingUp,
      title: "Metodologia Proprietária",
      description: "Processos únicos e personalizados"
    }
  ];

  return (
    <section id="about" className="py-20 bg-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
              Excelência em <span className="text-primary">Marketing Digital</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              A Udyatt Marketing é uma agência boutique especializada em estratégias premium de marketing digital. 
              Trabalhamos exclusivamente com empresas visionárias que buscam resultados extraordinários.
            </p>
            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="flex items-center"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center mr-4">
                    <feature.icon className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Professional team collaborating" 
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
            <motion.div 
              className="absolute -bottom-6 -right-6 bg-primary text-white p-6 rounded-2xl"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="text-center">
                <div className="font-playfair text-3xl font-bold">300+</div>
                <div className="text-sm">Projetos Entregues</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
