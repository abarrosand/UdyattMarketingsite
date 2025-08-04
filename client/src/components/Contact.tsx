import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertContactSubmissionSchema, type InsertContactSubmission } from "@shared/schema";
import { Mail, Phone, Globe, Send, Loader2 } from "lucide-react";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<InsertContactSubmission>({
    resolver: zodResolver(insertContactSubmissionSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      phone: "",
      service: "",
      message: ""
    }
  });

  const submitContactForm = useMutation({
    mutationFn: async (data: InsertContactSubmission) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Mensagem enviada com sucesso!",
        description: "Entraremos em contato em breve.",
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Erro ao enviar mensagem",
        description: error.message || "Tente novamente mais tarde.",
        variant: "destructive",
      });
    }
  });

  const onSubmit = async (data: InsertContactSubmission) => {
    setIsSubmitting(true);
    await submitContactForm.mutateAsync(data);
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "Contato@udyatt.com.br"
    },
    {
      icon: Phone,
      title: "Telefone",
      value: "+55 11 5198-3821"
    },
    {
      icon: Globe,
      title: "Website",
      value: "www.udyatt.com.br"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-accent dark:bg-gray-800 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6 text-[#181818]">
            Pronto para <span className="text-primary">Maximizar</span> seu ROI?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Entre em contato e descubra como podemos acelerar suas vendas com estratégias comprovadas
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="font-playfair text-2xl font-semibold mb-8 text-[#181818]">
              Fale Conosco
            </h3>
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  className="flex items-center"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mr-6">
                    <info.icon className="text-2xl text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#181818]">{info.title}</h4>
                    <p className="text-muted-foreground">{info.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <motion.div 
              className="mt-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <img 
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500" 
                alt="Modern office technology setup" 
                className="rounded-2xl shadow-lg w-full h-auto"
              />
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="bg-white dark:bg-gray-700 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="font-playfair text-2xl font-semibold mb-6 text-foreground">
              Receba uma Proposta Personalizada
            </h3>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name" className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm font-medium mb-2 text-[#181818]">
                    Nome
                  </Label>
                  <Input
                    id="name"
                    placeholder="Seu nome completo"
                    {...form.register("name")}
                    className="w-full"
                  />
                  {form.formState.errors.name && (
                    <p className="text-destructive text-sm mt-1">
                      {form.formState.errors.name.message}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="email" className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm font-medium mb-2 text-[#181818]">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    {...form.register("email")}
                    className="w-full"
                  />
                  {form.formState.errors.email && (
                    <p className="text-destructive text-sm mt-1">
                      {form.formState.errors.email.message}
                    </p>
                  )}
                </div>
              </div>
              
              <div>
                <Label htmlFor="company" className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm font-medium mb-2 text-[#181818]">
                  Empresa
                </Label>
                <Input
                  id="company"
                  placeholder="Nome da sua empresa"
                  {...form.register("company")}
                  className="w-full"
                />
                {form.formState.errors.company && (
                  <p className="text-destructive text-sm mt-1">
                    {form.formState.errors.company.message}
                  </p>
                )}
              </div>
              
              <div>
                <Label htmlFor="phone" className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm font-medium mb-2 text-[#181818]">
                  Telefone
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="(11) 99999-9999"
                  {...form.register("phone")}
                  className="w-full"
                />
                {form.formState.errors.phone && (
                  <p className="text-destructive text-sm mt-1">
                    {form.formState.errors.phone.message}
                  </p>
                )}
              </div>
              
              <div>
                <Label htmlFor="service" className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm font-medium mb-2 text-[#181818]">
                  Serviços de Interesse
                </Label>
                <Select onValueChange={(value) => form.setValue("service", value)}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Selecione um serviço" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ads">Gestão de ADS</SelectItem>
                    <SelectItem value="training">Sales Training</SelectItem>
                    <SelectItem value="funnels">Sales Funnels</SelectItem>
                    <SelectItem value="leadgen">Lead Generation</SelectItem>
                    <SelectItem value="social">Social Media</SelectItem>
                    <SelectItem value="website">Website de Vendas</SelectItem>
                    <SelectItem value="all">Pacote Completo</SelectItem>
                  </SelectContent>
                </Select>
                {form.formState.errors.service && (
                  <p className="text-destructive text-sm mt-1">
                    {form.formState.errors.service.message}
                  </p>
                )}
              </div>
              
              <div>
                <Label htmlFor="message" className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm font-medium mb-2 text-[#181818]">
                  Mensagem
                </Label>
                <Textarea
                  id="message"
                  rows={4}
                  placeholder="Descreva seus objetivos de vendas e faturamento atual..."
                  {...form.register("message")}
                  className="w-full"
                />
                {form.formState.errors.message && (
                  <p className="text-destructive text-sm mt-1">
                    {form.formState.errors.message.message}
                  </p>
                )}
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-primary hover:bg-secondary text-white py-4 px-6 rounded-lg font-semibold transition-colors"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="mr-2" size={16} />
                    Enviar Mensagem
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
