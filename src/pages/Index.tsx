import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Heart, 
  Brain, 
  Activity, 
  Target, 
  CheckCircle2, 
  Star, 
  Gift, 
  Shield,
  ChevronDown
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Index = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Heart className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">Equilíbrio Total</span>
          </div>
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            onClick={() => scrollToSection('comprar')}
          >
            Compre Agora
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-accent/30 to-background">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6 text-sm font-medium">
            <Star className="h-4 w-4" />
            Mais de 5.000 vidas transformadas
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Descubra o Método Cientificamente Comprovado para{" "}
            <span className="text-primary">Melhorar sua Saúde</span> em Apenas 21 Dias
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
            Transforme seu corpo e mente com um guia prático, baseado em estudos científicos, 
            que já ajudou milhares de pessoas a conquistar mais energia, saúde e bem-estar
          </p>
          
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 h-auto"
            onClick={() => scrollToSection('comprar')}
          >
            Quero Transformar Minha Vida Agora
          </Button>
          
          <p className="text-sm text-muted-foreground mt-4">
            ✓ Acesso imediato após pagamento • ✓ Garantia de 30 dias
          </p>
        </div>
      </section>

      {/* Benefícios */}
      <section className="py-20 px-4 bg-card">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
            O Que Você Vai Conquistar
          </h2>
          <p className="text-center text-muted-foreground mb-12 text-lg">
            Resultados comprovados em apenas 3 semanas
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Heart,
                title: "Mais Energia e Disposição",
                description: "Acorde todos os dias com vitalidade e motivação para conquistar seus objetivos"
              },
              {
                icon: Brain,
                title: "Clareza Mental",
                description: "Melhore seu foco, concentração e reduza a ansiedade do dia a dia"
              },
              {
                icon: Activity,
                title: "Corpo Mais Saudável",
                description: "Perca peso de forma saudável e sustentável, sem dietas malucas"
              },
              {
                icon: Target,
                title: "Hábitos Duradouros",
                description: "Crie rotinas que realmente funcionam e se mantêm a longo prazo"
              },
              {
                icon: CheckCircle2,
                title: "Sono de Qualidade",
                description: "Durma melhor e acorde revigorado, pronto para um novo dia"
              },
              {
                icon: Star,
                title: "Autoestima Elevada",
                description: "Sinta-se mais confiante e satisfeito com sua aparência e saúde"
              }
            ].map((benefit, index) => (
              <Card key={index} className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-6">
                  <benefit.icon className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
            Veja o Que Nossos Leitores Estão Dizendo
          </h2>
          <p className="text-center text-muted-foreground mb-12 text-lg">
            Histórias reais de transformação
          </p>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Maria Silva",
                role: "Professora, 42 anos",
                text: "Perdi 8kg em 21 dias e o melhor: aprendi a manter! Minha energia voltou e nunca me senti tão bem.",
                rating: 5
              },
              {
                name: "João Santos",
                role: "Empresário, 35 anos",
                text: "Estava sempre estressado e cansado. Este método mudou completamente minha rotina e minha saúde mental.",
                rating: 5
              },
              {
                name: "Ana Paula",
                role: "Designer, 28 anos",
                text: "Finalmente consegui criar hábitos que funcionam! O guia é prático, fácil de seguir e realmente funciona.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <Card key={index} className="bg-card border-2">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-foreground mb-4 italic">"{testimonial.text}"</p>
                  <div>
                    <p className="font-bold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre o Autor */}
      <section className="py-20 px-4 bg-accent/20">
        <div className="container mx-auto max-w-4xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="bg-muted rounded-lg aspect-square flex items-center justify-center">
              <div className="text-center">
                <Heart className="h-24 w-24 text-primary mx-auto mb-4" />
                <p className="text-muted-foreground">Foto do Autor</p>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Sobre o Autor
              </h2>
              <p className="text-foreground mb-4 leading-relaxed">
                <strong>Dr. Carlos Mendes</strong> é nutricionista especializado em comportamento alimentar 
                e qualidade de vida, com mais de 15 anos de experiência ajudando pessoas a transformarem 
                suas vidas através de hábitos saudáveis.
              </p>
              <p className="text-foreground mb-4 leading-relaxed">
                Formado pela USP e com mestrado em Nutrição Clínica, já atendeu mais de 10.000 pacientes 
                e desenvolveu o método dos 21 dias baseado em evidências científicas e resultados comprovados.
              </p>
              <ul className="space-y-2">
                {[
                  "Nutricionista CRN 12345",
                  "Mestre em Nutrição Clínica - USP",
                  "Especialista em Comportamento Alimentar",
                  "Autor de 3 livros sobre saúde e bem-estar"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-2 text-foreground">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Bônus */}
      <section className="py-20 px-4 bg-card">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
            Bônus Exclusivos
          </h2>
          <p className="text-center text-muted-foreground mb-12 text-lg">
            Apenas para os primeiros 100 compradores
          </p>
          
          <div className="space-y-4">
            {[
              {
                title: "Planilha de Acompanhamento de Hábitos",
                value: "R$ 47,00",
                description: "Ferramenta completa para monitorar seu progresso diário"
              },
              {
                title: "Checklist de Alimentação Saudável",
                value: "R$ 37,00",
                description: "Lista prática com 100+ alimentos funcionais e seus benefícios"
              },
              {
                title: "Guia de Exercícios em Casa",
                value: "R$ 67,00",
                description: "30 exercícios que você pode fazer sem equipamento"
              },
              {
                title: "Acesso ao Grupo VIP no Telegram",
                value: "R$ 97,00",
                description: "Comunidade exclusiva com suporte e motivação diária"
              }
            ].map((bonus, index) => (
              <Card key={index} className="border-2 border-primary/30">
                <CardContent className="p-6 flex items-start gap-4">
                  <Gift className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-foreground">{bonus.title}</h3>
                      <span className="text-primary font-bold">{bonus.value}</span>
                    </div>
                    <p className="text-muted-foreground">{bonus.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-8 p-6 bg-primary/10 rounded-lg">
            <p className="text-2xl font-bold text-primary mb-2">
              Valor Total dos Bônus: R$ 248,00
            </p>
            <p className="text-muted-foreground">
              Seu investimento hoje: Apenas R$ 47,00
            </p>
          </div>
        </div>
      </section>

      {/* Garantia */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-3xl">
          <Card className="border-2 border-secondary bg-secondary/5">
            <CardContent className="p-8 md:p-12 text-center">
              <Shield className="h-20 w-20 text-secondary mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Garantia Incondicional de 30 Dias
              </h2>
              <p className="text-lg text-foreground leading-relaxed mb-6">
                Você tem 30 dias para ler, aplicar e ver os resultados do método. 
                Se por qualquer motivo você não ficar satisfeito, basta enviar um e-mail 
                e devolvemos 100% do seu investimento. Sem perguntas, sem burocracia.
              </p>
              <p className="text-muted-foreground">
                Nosso compromisso é com sua transformação. O risco é zero para você.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Final */}
      <section id="comprar" className="py-20 px-4 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto max-w-3xl">
          <Card className="border-2 border-primary shadow-2xl">
            <CardContent className="p-8 md:p-12">
              <div className="text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Comece Sua Transformação Hoje
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Junte-se a mais de 5.000 pessoas que já transformaram suas vidas
                </p>
                
                <div className="bg-accent/30 p-6 rounded-lg mb-8">
                  <p className="text-sm text-muted-foreground line-through mb-2">
                    De R$ 147,00 por apenas
                  </p>
                  <p className="text-5xl font-bold text-primary mb-2">
                    R$ 47,00
                  </p>
                  <p className="text-muted-foreground">
                    ou 12x de R$ 4,32 no cartão
                  </p>
                </div>
                
                <Button 
                  size="lg" 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-xl py-8 mb-4"
                  onClick={() => window.open('https://pay.hotmart.com/seu-link-aqui', '_blank')}
                >
                  Quero Minha Cópia Agora
                </Button>
                
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p className="flex items-center justify-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    Acesso imediato ao e-book e todos os bônus
                  </p>
                  <p className="flex items-center justify-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    Garantia de 30 dias ou seu dinheiro de volta
                  </p>
                  <p className="flex items-center justify-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    Pagamento 100% seguro
                  </p>
                </div>
                
                <div className="mt-6 p-4 bg-destructive/10 rounded-lg">
                  <p className="text-destructive font-semibold">
                    ⚠️ ATENÇÃO: Apenas 23 vagas restantes para acesso aos bônus exclusivos
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-card">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
            Perguntas Frequentes
          </h2>
          <p className="text-center text-muted-foreground mb-12 text-lg">
            Tire suas dúvidas antes de começar
          </p>
          
          <Accordion type="single" collapsible className="space-y-4">
            {[
              {
                question: "O método realmente funciona em 21 dias?",
                answer: "Sim! O período de 21 dias é baseado em estudos científicos sobre formação de hábitos. Neste tempo, você verá mudanças significativas em sua energia, disposição e começará a ver resultados no corpo. Os hábitos criados continuarão gerando resultados a longo prazo."
              },
              {
                question: "Preciso fazer dieta restritiva?",
                answer: "Não! O método não envolve dietas malucas ou restrições extremas. Você aprenderá a fazer escolhas inteligentes, criar um equilíbrio saudável e desenvolver uma relação positiva com a alimentação."
              },
              {
                question: "Como recebo o e-book?",
                answer: "Após a confirmação do pagamento, você recebe imediatamente um e-mail com o link para download do e-book em PDF e acesso a todos os bônus. Você pode ler no celular, tablet ou computador."
              },
              {
                question: "E se eu não gostar do conteúdo?",
                answer: "Você tem 30 dias de garantia incondicional. Se não ficar satisfeito por qualquer motivo, basta enviar um e-mail e devolvemos 100% do seu investimento. Sem perguntas, sem complicação."
              },
              {
                question: "Preciso de equipamentos ou academia?",
                answer: "Não! O método inclui exercícios que podem ser feitos em casa, sem equipamentos. É perfeito para quem tem rotina corrida e quer resultados práticos."
              },
              {
                question: "O pagamento é seguro?",
                answer: "Sim! Utilizamos a plataforma de pagamento mais segura do Brasil, com certificado SSL e criptografia de dados. Seus dados estão 100% protegidos."
              },
              {
                question: "Posso parcelar o pagamento?",
                answer: "Sim! Você pode parcelar em até 12x no cartão de crédito. O investimento fica muito acessível para transformar sua saúde."
              }
            ].map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-2 border-border rounded-lg px-6">
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-foreground text-background">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Heart className="h-6 w-6" />
                <span className="text-lg font-bold">Equilíbrio Total</span>
              </div>
              <p className="text-background/80">
                Transformando vidas através de hábitos saudáveis e sustentáveis.
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">Contato</h3>
              <ul className="space-y-2 text-background/80">
                <li>contato@equilibriototal.com.br</li>
                <li>WhatsApp: (11) 99999-9999</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Links Úteis</h3>
              <ul className="space-y-2 text-background/80">
                <li><a href="#" className="hover:text-background">Política de Privacidade</a></li>
                <li><a href="#" className="hover:text-background">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-background">Dúvidas Frequentes</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-background/20 pt-8 text-center text-background/60 text-sm">
            <p>© 2024 Equilíbrio Total. Todos os direitos reservados.</p>
            <p className="mt-2">CNPJ: 00.000.000/0001-00</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
