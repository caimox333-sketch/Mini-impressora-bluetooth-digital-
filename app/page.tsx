"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { 
  Star, 
  Zap, 
  Bluetooth, 
  Battery, 
  Smartphone, 
  Image as ImageIcon,
  Sparkles,
  Check,
  ChevronDown,
  Truck,
  Shield,
  Clock,
  Play,
  Droplets
} from "lucide-react"
import { cn } from "@/lib/utils"

const BUY_LINK = "https://magnataspay.com/mini-impressora-bluetooth-digital"

// Hero Section
function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-8 pb-16 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
      
      {/* Free shipping badge */}
      <div className="animate-fade-in-up mb-6">
        <div className="glass px-4 py-2 rounded-full flex items-center gap-2 neon-border">
          <Truck className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary">Frete Grátis Hoje</span>
        </div>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-1 mb-4 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
        ))}
        <span className="text-muted-foreground text-sm ml-2">(2.847 avaliações)</span>
      </div>

      {/* Headline */}
      <h1 className="text-3xl md:text-5xl font-bold text-center text-balance leading-tight mb-4 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
        Imprima Onde Quiser{" "}
        <span className="text-primary neon-text">Diretamente do Seu Celular</span>
      </h1>

      {/* Subheadline */}
      <p className="text-muted-foreground text-center text-lg max-w-md mb-8 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
        A mini impressora portátil que transformou a vida de mais de <span className="text-primary font-semibold">50.000 brasileiros</span>. Sem tinta, sem complicação.
      </p>

      {/* Product Image */}
      <div className="relative w-full max-w-sm mb-8 animate-float">
        <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-3xl" />
        <div className="relative aspect-square rounded-3xl overflow-hidden glass p-4">
          <Image
            src="/images/printer-hero.jpg"
            alt="Mini Impressora Bluetooth Portátil"
            fill
            className="object-cover rounded-2xl"
            priority
          />
        </div>
        {/* Floating badge */}
        <div className="absolute -right-2 -top-2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold animate-pulse-neon">
          #1 Vendas
        </div>
      </div>

      {/* CTA Button */}
      <a 
        href={BUY_LINK}
        className="w-full max-w-sm bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg py-4 px-8 rounded-2xl transition-all duration-300 animate-pulse-neon text-center block"
      >
        QUERO MINHA IMPRESSORA
      </a>

      {/* Trust badges */}
      <div className="flex items-center gap-4 mt-6 text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          <Shield className="w-4 h-4 text-primary" />
          <span>Garantia 7 dias</span>
        </div>
        <div className="flex items-center gap-1">
          <Truck className="w-4 h-4 text-primary" />
          <span>Entrega Rápida</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-muted-foreground" />
      </div>
    </section>
  )
}

// Benefits Section
function BenefitsSection() {
  const benefits = [
    { icon: Droplets, title: "Sem Tinta", description: "Tecnologia térmica avançada" },
    { icon: Bluetooth, title: "Bluetooth Instantâneo", description: "Conexão em 3 segundos" },
    { icon: Sparkles, title: "Ultra Portátil", description: "Cabe no bolso" },
    { icon: Smartphone, title: "Android & iPhone", description: "100% compatível" },
    { icon: ImageIcon, title: "Fotos & Etiquetas", description: "Imprima de tudo" },
    { icon: Battery, title: "Bateria Longa", description: "Até 200 impressões" },
  ]

  return (
    <section className="py-16 px-4">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">
        Por Que Escolher a <span className="text-primary">PrintGo</span>?
      </h2>
      <p className="text-muted-foreground text-center mb-10">
        Tecnologia que simplifica sua vida
      </p>
      
      <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto">
        {benefits.map((benefit, index) => (
          <div 
            key={benefit.title}
            className="glass rounded-2xl p-4 neon-border hover:scale-105 transition-transform duration-300"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-3">
              <benefit.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-1">{benefit.title}</h3>
            <p className="text-sm text-muted-foreground">{benefit.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// Demo Section (TikTok/Reels style)
function DemoSection() {
  const demos = [
    { image: "/images/printer-demo.jpg", label: "Impressão em Ação" },
    { image: "/images/printer-lifestyle.jpg", label: "Uso no Dia a Dia" },
    { image: "/images/printed-photos.jpg", label: "Resultados Incríveis" },
  ]

  return (
    <section className="py-16 px-4 bg-secondary/50">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">
        Veja na <span className="text-primary">Prática</span>
      </h2>
      <p className="text-muted-foreground text-center mb-10">
        Milhares de pessoas já estão impressionando
      </p>

      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 max-w-lg mx-auto">
        {demos.map((demo, index) => (
          <div 
            key={demo.label}
            className="relative min-w-[200px] aspect-[9/16] rounded-2xl overflow-hidden glass neon-border flex-shrink-0"
          >
            <Image
              src={demo.image}
              alt={demo.label}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <Play className="w-4 h-4 text-primary-foreground fill-current" />
                </div>
                <span className="text-sm font-medium">{demo.label}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// How It Works Section
function HowItWorksSection() {
  const steps = [
    { number: "01", title: "Conecte via Bluetooth", description: "Pareie em segundos com seu celular" },
    { number: "02", title: "Escolha a Imagem", description: "Selecione fotos, textos ou etiquetas" },
    { number: "03", title: "Clique em Imprimir", description: "Um toque e pronto" },
    { number: "04", title: "Receba Instantaneamente", description: "Sua impressão sai na hora" },
  ]

  return (
    <section className="py-16 px-4">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">
        Como <span className="text-primary">Funciona</span>?
      </h2>
      <p className="text-muted-foreground text-center mb-10">
        Simples assim, em 4 passos
      </p>

      <div className="max-w-lg mx-auto space-y-4">
        {steps.map((step, index) => (
          <div 
            key={step.number}
            className="glass rounded-2xl p-4 flex items-center gap-4 neon-border"
          >
            <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
              <span className="text-2xl font-bold text-primary">{step.number}</span>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </div>
            {index < steps.length - 1 && (
              <div className="absolute left-7 top-full w-0.5 h-4 bg-primary/30" />
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

// Testimonials Section
function TestimonialsSection() {
  const testimonials = [
    {
      name: "Maria Silva",
      avatar: "MS",
      rating: 5,
      comment: "Simplesmente INCRÍVEL! Uso para imprimir etiquetas do meu negócio. Chegou super rápido e funciona perfeitamente!",
      verified: true
    },
    {
      name: "João Santos",
      avatar: "JS",
      rating: 5,
      comment: "Comprei pra minha filha e ela amou! Imprime as fotos do celular na hora. Qualidade surpreendente pelo preço.",
      verified: true
    },
    {
      name: "Ana Oliveira",
      avatar: "AO",
      rating: 5,
      comment: "Melhor compra que fiz esse ano! Uso no meu trabalho como organizadora e economizo muito tempo. Recomendo demais!",
      verified: true
    },
    {
      name: "Carlos Ferreira",
      avatar: "CF",
      rating: 5,
      comment: "Estava com medo de comprar, mas valeu cada centavo. Conectou no meu iPhone sem problemas. Top demais!",
      verified: true
    },
  ]

  return (
    <section className="py-16 px-4 bg-secondary/50">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">
        O Que Nossos <span className="text-primary">Clientes</span> Dizem
      </h2>
      <p className="text-muted-foreground text-center mb-10">
        +2.847 avaliações verificadas
      </p>

      <div className="space-y-4 max-w-lg mx-auto">
        {testimonials.map((testimonial, index) => (
          <div 
            key={testimonial.name}
            className="glass rounded-2xl p-4 neon-border"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">
                {testimonial.avatar}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-foreground">{testimonial.name}</span>
                  {testimonial.verified && (
                    <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">
                      Verificado
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-0.5">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-muted-foreground text-sm">{testimonial.comment}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// Countdown Timer Component
function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 47,
    seconds: 33
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev
        
        if (seconds > 0) {
          seconds--
        } else if (minutes > 0) {
          minutes--
          seconds = 59
        } else if (hours > 0) {
          hours--
          minutes = 59
          seconds = 59
        } else {
          // Reset timer
          hours = 2
          minutes = 47
          seconds = 33
        }
        
        return { hours, minutes, seconds }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="flex items-center justify-center gap-2 animate-countdown">
      <div className="glass px-3 py-2 rounded-xl text-center min-w-[60px]">
        <span className="text-2xl font-bold text-primary">{String(timeLeft.hours).padStart(2, '0')}</span>
        <p className="text-xs text-muted-foreground">horas</p>
      </div>
      <span className="text-2xl font-bold text-primary">:</span>
      <div className="glass px-3 py-2 rounded-xl text-center min-w-[60px]">
        <span className="text-2xl font-bold text-primary">{String(timeLeft.minutes).padStart(2, '0')}</span>
        <p className="text-xs text-muted-foreground">min</p>
      </div>
      <span className="text-2xl font-bold text-primary">:</span>
      <div className="glass px-3 py-2 rounded-xl text-center min-w-[60px]">
        <span className="text-2xl font-bold text-primary">{String(timeLeft.seconds).padStart(2, '0')}</span>
        <p className="text-xs text-muted-foreground">seg</p>
      </div>
    </div>
  )
}

// Offer Section
function OfferSection() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-lg mx-auto">
        <div className="glass rounded-3xl p-6 neon-border relative overflow-hidden">
          {/* Background glow */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
          
          <div className="relative">
            {/* Urgency badge */}
            <div className="flex justify-center mb-4">
              <div className="bg-destructive/20 text-destructive px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-2">
                <Zap className="w-4 h-4" />
                ESTOQUE LIMITADO - Últimas 23 unidades
              </div>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-center mb-6">
              Oferta <span className="text-primary">Especial</span> de Hoje
            </h2>

            {/* Countdown */}
            <div className="mb-6">
              <p className="text-center text-muted-foreground text-sm mb-2">Oferta expira em:</p>
              <CountdownTimer />
            </div>

            {/* Price */}
            <div className="text-center mb-6">
              <p className="text-muted-foreground line-through text-lg">De: R$ 199,90</p>
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-muted-foreground">Por apenas:</span>
              </div>
              <p className="text-5xl font-bold text-primary neon-text">R$ 69,90</p>
              <p className="text-muted-foreground mt-2">ou 12x de R$ 6,99 sem juros</p>
            </div>

            {/* Benefits list */}
            <div className="space-y-2 mb-6">
              {[
                "Frete Grátis para todo Brasil",
                "Garantia de 7 dias",
                "Entrega em até 15 dias úteis",
                "Suporte via WhatsApp"
              ].map((benefit) => (
                <div key={benefit} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-sm text-foreground">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a 
              href={BUY_LINK}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg py-4 px-8 rounded-2xl transition-all duration-300 animate-pulse-neon flex items-center justify-center gap-2"
            >
              <Zap className="w-5 h-5" />
              COMPRAR COM DESCONTO
            </a>

            {/* Payment methods */}
            <p className="text-center text-muted-foreground text-xs mt-4">
              Pagamento 100% seguro via Pix, Cartão ou Boleto
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// Guarantee Section
function GuaranteeSection() {
  return (
    <section className="py-16 px-4 bg-secondary/50">
      <div className="max-w-lg mx-auto text-center">
        <div className="glass rounded-3xl p-6 neon-border">
          <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
            <Shield className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-2xl font-bold mb-2">
            Garantia de <span className="text-primary">7 Dias</span>
          </h2>
          <p className="text-muted-foreground mb-4">
            Se você não ficar 100% satisfeito com sua impressora, devolvemos seu dinheiro. 
            Sem perguntas, sem burocracia. Sua satisfação é nossa prioridade.
          </p>
          <div className="flex items-center justify-center gap-2 text-primary">
            <Check className="w-5 h-5" />
            <span className="font-semibold">Compra 100% Segura</span>
          </div>
        </div>
      </div>
    </section>
  )
}

// FAQ Section
function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  
  const faqs = [
    {
      question: "Funciona em iPhone?",
      answer: "Sim! A PrintGo é 100% compatível com iPhone (iOS 10+) e Android (5.0+). Basta baixar o app gratuito e conectar via Bluetooth."
    },
    {
      question: "Precisa de tinta?",
      answer: "Não! A PrintGo usa tecnologia térmica avançada que dispensa tintas ou cartuchos. Você só precisa do papel térmico, que já vem incluso no kit."
    },
    {
      question: "Qual papel usa?",
      answer: "A impressora usa papel térmico de 57mm, facilmente encontrado em papelarias ou online. É o mesmo papel de cupom fiscal, super acessível!"
    },
    {
      question: "Quanto dura a bateria?",
      answer: "A bateria de 1000mAh permite até 200 impressões com uma única carga. O carregamento completo leva cerca de 2 horas via USB-C."
    },
    {
      question: "É fácil conectar?",
      answer: "Super fácil! É só ligar o Bluetooth do celular, abrir o app e clicar em conectar. Em menos de 10 segundos você já está imprimindo."
    },
  ]

  return (
    <section className="py-16 px-4">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">
        Perguntas <span className="text-primary">Frequentes</span>
      </h2>
      <p className="text-muted-foreground text-center mb-10">
        Tire suas dúvidas
      </p>

      <div className="max-w-lg mx-auto space-y-3">
        {faqs.map((faq, index) => (
          <div 
            key={faq.question}
            className="glass rounded-2xl overflow-hidden neon-border"
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full p-4 flex items-center justify-between text-left"
            >
              <span className="font-semibold text-foreground">{faq.question}</span>
              <ChevronDown 
                className={cn(
                  "w-5 h-5 text-primary transition-transform duration-300",
                  openIndex === index && "rotate-180"
                )} 
              />
            </button>
            <div 
              className={cn(
                "overflow-hidden transition-all duration-300",
                openIndex === index ? "max-h-40 pb-4 px-4" : "max-h-0"
              )}
            >
              <p className="text-muted-foreground text-sm">{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

// Final CTA Section
function FinalCTASection() {
  return (
    <section className="py-16 px-4 bg-gradient-to-t from-primary/10 via-background to-background">
      <div className="max-w-lg mx-auto text-center">
        <div className="mb-6">
          <Clock className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-balance">
            Transforme Seu Celular em Uma{" "}
            <span className="text-primary neon-text">Impressora Portátil</span> Agora
          </h2>
          <p className="text-muted-foreground mb-6">
            Não perca essa oportunidade única. Estoque limitado e oferta por tempo limitado!
          </p>
        </div>

        {/* Price reminder */}
        <div className="mb-6">
          <p className="text-muted-foreground line-through">R$ 199,90</p>
          <p className="text-4xl font-bold text-primary neon-text">R$ 69,90</p>
          <p className="text-sm text-muted-foreground">+ Frete Grátis</p>
        </div>

        {/* Final CTA */}
        <a 
          href={BUY_LINK}
          className="w-full max-w-sm mx-auto bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xl py-5 px-8 rounded-2xl transition-all duration-300 animate-pulse-neon flex items-center justify-center gap-2"
        >
          COMPRAR AGORA
        </a>

        {/* Trust badges */}
        <div className="flex items-center justify-center gap-4 mt-6 text-xs text-muted-foreground flex-wrap">
          <div className="flex items-center gap-1">
            <Shield className="w-4 h-4 text-primary" />
            <span>Compra Segura</span>
          </div>
          <div className="flex items-center gap-1">
            <Truck className="w-4 h-4 text-primary" />
            <span>Frete Grátis</span>
          </div>
          <div className="flex items-center gap-1">
            <Check className="w-4 h-4 text-primary" />
            <span>Garantia 7 dias</span>
          </div>
        </div>

        {/* Footer */}
        <p className="text-muted-foreground text-xs mt-10">
          © 2024 PrintGo. Todos os direitos reservados.
        </p>
      </div>
    </section>
  )
}

// Floating CTA Button
function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div 
      className={cn(
        "fixed bottom-4 left-4 right-4 z-50 transition-all duration-300",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
      )}
    >
      <a 
        href={BUY_LINK}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-4 px-6 rounded-2xl flex items-center justify-between animate-pulse-neon"
      >
        <div>
          <p className="text-xs opacity-80">Oferta Especial</p>
          <p className="text-lg font-bold">R$ 69,90</p>
        </div>
        <span className="bg-background/20 px-4 py-2 rounded-xl font-semibold">
          COMPRAR
        </span>
      </a>
    </div>
  )
}

// Main Page Component
export default function SalesPage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <BenefitsSection />
      <DemoSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <OfferSection />
      <GuaranteeSection />
      <FAQSection />
      <FinalCTASection />
      <FloatingCTA />
    </main>
  )
}
