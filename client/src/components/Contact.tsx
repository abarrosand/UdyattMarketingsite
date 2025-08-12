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
import { Send, Loader2, Mail, Phone } from "lucide-react";
import contactImg from "@assets/AdobeStock_598623116_1755019430079.jpeg";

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
      website: "",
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

  return (
    <section id="contact" className="py-20 bg-accent dark:bg-gray-800 transition-colors duration-500 pl-[-5px] pr-[-5px] pt-[15px] pb-[15px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="mb-12">
            <img 
              src={contactImg} 
              alt="Maximize ROI" 
              className="mx-auto rounded-2xl shadow-lg max-w-lg w-full h-48 object-cover"
            />
          </div>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6 text-[#181818]">
            Pronto para <span className="text-primary">Maximizar</span> seu ROI?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Entre em contato e descubra como podemos acelerar suas vendas com estratégias comprovadas
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {/* Contact Form Only */}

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
                <Label htmlFor="website" className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm font-medium mb-2 text-[#181818]">
                  Website da empresa
                </Label>
                <Input
                  id="website"
                  type="url"
                  placeholder="https://www.suaempresa.com.br"
                  {...form.register("website")}
                  className="w-full"
                />
                {form.formState.errors.website && (
                  <p className="text-destructive text-sm mt-1">
                    {form.formState.errors.website.message}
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

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Entre em Contato
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Pronto para transformar seu negócio? Fale conosco e descubra como podemos impulsionar seus resultados.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Informações de Contato
              </h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-4 bg-white dark:bg-gray-700 rounded-lg shadow-sm border border-gray-200 dark:border-gray-600">
                  <div className="flex-shrink-0">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Email</p>
                    <p className="text-gray-600 dark:text-gray-300">contato@udyatt.com.br</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 p-4 bg-white dark:bg-gray-700 rounded-lg shadow-sm border border-gray-200 dark:border-gray-600">
                  <div className="flex-shrink-0">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Telefone</p>
                    <p className="text-gray-600 dark:text-gray-300">+55 (11) 99999-9999</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white dark:bg-gray-700 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500"
          >
            <h3 className="font-playfair text-2xl font-semibold mb-6 text-foreground">
              Fale Conosco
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
                <Label htmlFor="website" className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm font-medium mb-2 text-[#181818]">
                  Website da empresa
                </Label>
                <Input
                  id="website"
                  type="url"
                  placeholder="https://www.suaempresa.com.br"
                  {...form.register("website")}
                  className="w-full"
                />
                {form.formState.errors.website && (
                  <p className="text-destructive text-sm mt-1">
                    {form.formState.errors.website.message}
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