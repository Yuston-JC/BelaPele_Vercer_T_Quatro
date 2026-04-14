/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  ArrowRight, 
  Star, 
  ShieldCheck, 
  User, 
  Clock, 
  ChevronRight,
  MessageCircle,
  ThumbsUp,
  MapPin,
  Mail,
  Smartphone
} from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '@/components/ui/accordion';
import { NotificationToast } from '@/components/NotificationToast';
import { cn } from '@/lib/utils';

const VideoPlayer = () => {
  useEffect(() => {
    // Load SDK first
    const sdkScript = document.createElement("script");
    sdkScript.src = "https://scripts.converteai.net/lib/js/smartplayer-wc/v4/sdk.js";
    sdkScript.async = true;
    document.head.appendChild(sdkScript);

    // Load Player script
    const playerScript = document.createElement("script");
    playerScript.src = "https://scripts.converteai.net/724e9fad-7167-46ce-ae37-439b2305bf1e/players/69d2ea14c5b65f18923196c5/v4/player.js";
    playerScript.async = true;
    document.head.appendChild(playerScript);

    return () => {
      if (document.head.contains(sdkScript)) document.head.removeChild(sdkScript);
      if (document.head.contains(playerScript)) document.head.removeChild(playerScript);
    };
  }, []);

  return (
    <div className="w-full max-w-[400px] mx-auto my-6 rounded-2xl shadow-2xl border-4 border-white/20 overflow-hidden">
      <div 
        dangerouslySetInnerHTML={{ 
          __html: `<vturb-smartplayer id="vid-69d2ea14c5b65f18923196c5" style="display: block; margin: 0 auto; width: 100%; max-width: 400px;"></vturb-smartplayer>` 
        }}
      />
    </div>
  );
};

const ScarcityBar = () => {
  const [timeLeft, setTimeLeft] = useState(55 * 60);
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const hoje = new Date();
    const opcoes: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    setCurrentDate(hoje.toLocaleDateString('pt-BR', opcoes));

    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

  return (
    <div className="fixed top-0 left-0 w-full bg-black text-white text-center py-3 px-4 font-sans text-sm md:text-lg font-bold z-[9999] shadow-lg">
      <span className="flex items-center justify-center flex-wrap gap-1">
        ⚠️ Esta Oferta Terminará Brevemente ({currentDate}) 
        <span className="whitespace-nowrap ml-1">
          Tempo Restante <span className="text-[#ff3b3b] text-base md:text-xl ml-1">{formattedTime}</span>
        </span>
      </span>
    </div>
  );
};

const LiveViewers = () => {
  const [count, setCount] = useState(126);
  const [growing, setGrowing] = useState(true);

  useEffect(() => {
    const max = 131;
    const minOsc = 127;

    const timer = setInterval(() => {
      setCount((prev) => {
        let change = Math.floor(Math.random() * 2) + 1;
        let next = prev;
        
        if (growing) {
          next = prev + change;
          if (next >= max) {
            next = max;
            setGrowing(false);
          }
        } else {
          next = prev - change;
          if (next <= minOsc) {
            next = minOsc;
            setGrowing(true);
          }
        }
        return next;
      });
    }, 2500); // Alteração a cada 2.5 segundos (mais que os 1.5s solicitados)

    return () => clearInterval(timer);
  }, [growing]);

  return (
    <div className="inline-flex items-center gap-2 bg-[#fff5f5] text-[#333] py-2 px-4 rounded-full shadow-sm text-sm md:text-base font-sans mt-2">
      <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-pulse shadow-[0_0_8px_rgba(220,38,38,0.5)]" />
      <span><span className="font-bold">{count}</span> pessoas assistindo agora</span>
    </div>
  );
};

const Comment = ({ name, text, time, likes, avatar }: { name: string, text: string, time: string, likes: number, avatar: string }) => (
  <div className="flex gap-3 py-4 border-b border-gray-100 last:border-0">
    <img src={avatar} alt={name} className="w-10 h-10 rounded-full object-cover shrink-0" referrerPolicy="no-referrer" />
    <div className="flex flex-col gap-1">
      <div className="bg-gray-50 p-3 rounded-2xl">
        <span className="font-bold text-sm text-blue-900">{name}</span>
        <p className="text-sm text-gray-700 mt-1 leading-relaxed">{text}</p>
      </div>
      <div className="flex gap-4 text-xs font-semibold text-gray-500 ml-2">
        <button className="hover:underline">Curtir</button>
        <button className="hover:underline">Responder</button>
        <span>{time}</span>
        {likes > 0 && (
          <div className="flex items-center gap-1 text-blue-600">
            <ThumbsUp className="w-3 h-3 fill-current" />
            <span>{likes}</span>
          </div>
        )}
      </div>
    </div>
  </div>
);

export default function App() {
  const benefits = [
    "Reduzir a Acne de forma eficaz",
    "Limpar manchas e marcas escuras na pele",
    "Reduzir as Espinhas",
    "Restaurar a pele de forma funcional",
    "Tornar a pele mais limpa e uniforme"
  ];

  const targetAudience = [
    "Quem tem acne e manchas persistentes",
    "Para quem sofre com espinhas e cravos",
    "Para quem quer uniformizar o tom da pele",
    "Para quem tem marcas escuras na pele",
    "Para quem busca uma pele macia e saudável"
  ];

  const steps = [
    { title: "Clique no botão", desc: "Clique em 'Quero Restaurar Minha Pele/Obter BelaPele'" },
    { title: "Preencha seus dados", desc: "Informe seu e-mail e numero de whatsApp para entrega" },
    { title: "Escolha a Carteira Móvel", desc: "M-Pesa, e-Mola ou Banco" },
    { title: "Introduza o número", desc: "Digite o número da sua carteira móvel" },
    { title: "Confirme a compra", desc: "Aceite a solicitação no seu celular" },
    { title: "Processamento", desc: "Espere poucos segundos enquanto processa" },
    { title: "Recebimento", desc: "Receba no seu E-Mail e WhatsApp" }
  ];

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/30 pt-16 md:pt-20">
      <ScarcityBar />

      {/* Hero Section */}
      <header className="relative pt-12 pb-16 px-6">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(var(--primary),0.1),transparent_70%)] pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto text-center"
        >
          <h1 className="font-heading text-3xl md:text-5xl font-bold text-foreground leading-[1.2] tracking-tight mb-6">
            Sim, você pode Tratar Acne e Manchas de <span className="italic">forma simples e eficaz</span>. Veja o vídeo do início ao fim e Descubra como
          </h1>
          <p className="text-muted-foreground text-lg mb-8 max-w-lg mx-auto leading-relaxed">
            Descubra como tratar acne, manchas e espinhas de forma eficaz e restaure a sua beleza
          </p>
          
          <VideoPlayer />
          
          <p className="text-xs text-muted-foreground mt-6 mb-2 flex items-center justify-center gap-2">
            <Clock className="w-3 h-3" /> Assista ao vídeo até o fim para descobrir o segredo
          </p>
          
          <LiveViewers />
        </motion.div>
      </header>

      {/* Benefits Section */}
      <section className="py-16 px-6 bg-white/50">
        <div className="max-w-xl mx-auto">
          <h2 className="font-heading text-3xl font-bold mb-8 text-center uppercase tracking-tight">O BelaPele tem o objetivo de:</h2>
          <div className="grid gap-4">
            {benefits.map((benefit, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white shadow-sm border border-border/50"
              >
                <div className="bg-primary/10 p-2 rounded-full">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                </div>
                <span className="font-medium text-foreground/80">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Audience - Styled like Benefits */}
      <section className="py-16 px-6 bg-secondary/10">
        <div className="max-w-xl mx-auto">
          <h2 className="font-heading text-3xl font-bold mb-8 text-center uppercase tracking-tight">Para quem é o BelaPele?</h2>
          <div className="grid gap-4">
            {targetAudience.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white shadow-sm border border-border/50"
              >
                <div className="bg-primary/10 p-2 rounded-full">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <span className="font-medium text-foreground/80">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-xl mx-auto">
          <h2 className="font-heading text-3xl font-bold mb-8 text-center">Dúvidas Comuns</h2>
          <Accordion className="w-full space-y-4">
            <AccordionItem value="item-1" className="border rounded-xl px-4 bg-gray-50/50">
              <AccordionTrigger className="text-left font-bold hover:no-underline py-4">
                1. Será que funciona no meu tipo de pele?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                Sim, o conteúdo pode ser aplicado em diferentes tipos de pele, inclusive peles enrugadas, e serve tanto para homens como para mulheres.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border rounded-xl px-4 bg-gray-50/50">
              <AccordionTrigger className="text-left font-bold hover:no-underline py-4">
                2. Vou ter acesso imediato?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                Sim! O acesso ao BelaPele é liberado instantaneamente após a compra. Utilizamos uma plataforma de pagamentos totalmente segura que protege seus dados e garante a entrega imediata do conteúdo.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border rounded-xl px-4 bg-gray-50/50">
              <AccordionTrigger className="text-left font-bold hover:no-underline py-4">
                3. Posso confiar no conteúdo?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                Sim! O BelaPele usa uma metodologia testada e aprovada para melhorar a pele em passos simples no seu dia a dia. Além disso, temos uma comunidade de pessoas que já aplicaram o método e tiveram resultados satisfatórios.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="border rounded-xl px-4 bg-gray-50/50">
              <AccordionTrigger className="text-left font-bold hover:no-underline py-4">
                4. E se eu não gostar?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                O BelaPele foi desenvolvido para proporcionar uma experiência satisfatória. Além disso, possui garantia de 7 dias, permitindo que você receba seu dinheiro de volta caso não fique satisfeito.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-16 px-6 bg-secondary/20">
        <div className="max-w-xl mx-auto">
          <h2 className="font-heading text-3xl font-bold mb-8 text-center">Provas Sociais</h2>
          <div className="space-y-8">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white max-w-[320px] mx-auto">
              <img 
                src="https://res.cloudinary.com/dhu5frqjj/image/upload/v1776026295/prova_social_whatsapp_1_ojlatt.jpg" 
                alt="Conversa de WhatsApp com resultados reais 1" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white max-w-[320px] mx-auto">
              <img 
                src="https://res.cloudinary.com/dhu5frqjj/image/upload/v1776091618/prova_22_nmyxn4.jpg" 
                alt="Conversa de WhatsApp com resultados reais 2" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white max-w-[320px] mx-auto">
              <img 
                src="https://res.cloudinary.com/dhu5frqjj/image/upload/v1776033861/prova_social_3_vrsnwn.jpg" 
                alt="Conversa de WhatsApp com resultados reais 3" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <p className="text-center text-muted-foreground text-sm mt-8 italic px-4">
            "Minha cara está diferente... meu antes e depois está muito incrível" - Sara, cliente BelaPele.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 px-6 bg-white md:bg-transparent">
        <div className="max-w-xl mx-auto">
          <a 
            href="https://pagina-bela-pele-intermediaria-v5.vercel.app/"
            className={cn(
              buttonVariants(),
              "w-full h-16 text-xl font-bold rounded-2xl shadow-[0_8px_30px_rgb(var(--primary)/0.3)] hover:scale-[1.02] transition-transform active:scale-95 bg-primary text-white flex items-center justify-center font-poppins"
            )}
          >
            OBTER BELAPELE AGORA <ArrowRight className="ml-2 w-6 h-6" />
          </a>
          <div className="mt-4 flex items-center justify-center gap-4 text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
            <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> Compra Segura</span>
            <span className="flex items-center gap-1"><Star className="w-3 h-3 fill-current" /> Satisfação Garantida</span>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-heading text-2xl font-bold">Comentários</h2>
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <MessageCircle className="w-4 h-4" />
              <span>128 comentários</span>
            </div>
          </div>
          
          <div className="space-y-2">
            <Comment 
              name="Misa Rafael" 
              text="Estou amando! Minha pele está muito mais limpa e bonita! Recomendo muito." 
              time="2 min" 
              likes={12} 
              avatar="https://picsum.photos/seed/user1/100/100" 
            />
            <Comment 
              name="Joana P." 
              text="Vocês, não é mentira isso, funciona de verdade, não tenham medo de experimentar. Minhas manchas sumiram em 2 semanas." 
              time="15 min" 
              likes={8} 
              avatar="https://picsum.photos/seed/user2/100/100" 
            />
            <Comment 
              name="Ana C." 
              text="Essa não é aquela doctora da televisão? Vi ela falando sobre isso ontem!" 
              time="45 min" 
              likes={3} 
              avatar="https://picsum.photos/seed/user3/100/100" 
            />
            <Comment 
              name="Paula Cassiano" 
              text="Também tem coisa para Barriga? Queria algo assim tão eficaz pra emagrecer." 
              time="1 hora" 
              likes={0} 
              avatar="https://picsum.photos/seed/user4/100/100" 
            />
          </div>
          
          <Button variant="ghost" className="w-full mt-6 text-primary font-bold font-poppins">
            Ver mais comentários
          </Button>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-16 px-6 bg-secondary/30">
        <div className="max-w-xl mx-auto">
          <h2 className="font-heading text-3xl font-bold mb-12 text-center">Como Obter o BelaPele?</h2>
          <div className="relative space-y-8 before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-0.5 before:bg-primary/20">
            {steps.map((step, i) => (
              <div key={i} className="relative pl-12">
                <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm z-10 shadow-lg shadow-primary/20">
                  {i + 1}
                </div>
                <h3 className="font-bold text-lg mb-1">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expert Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-xl mx-auto text-center">
          <div className="relative inline-block mb-8">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl -z-10" />
            <img 
              src="https://res.cloudinary.com/dhu5frqjj/image/upload/v1776037741/mauricia_foto_c4cgwk.jpg" 
              alt="Dra. Maurícia Carlos" 
              className="w-48 h-48 rounded-full object-cover border-4 border-white shadow-xl mx-auto"
              referrerPolicy="no-referrer"
            />
          </div>
          <h2 className="font-heading text-3xl font-bold mb-2">Dra. Maurícia Carlos</h2>
          <p className="text-primary font-bold uppercase tracking-widest text-xs mb-6">Especialista em Cuidados da Pele</p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Especialista formada em Cuidados da Pele e Dermatologia na Universidade de Campurbeg USA. Dedicada a trazer as melhores soluções para a pele moçambicana.
          </p>
          <Separator className="my-12 opacity-50" />
          <h3 className="font-heading text-2xl font-bold mb-6">Nosso Trabalho</h3>
          <div className="mb-8 rounded-2xl overflow-hidden shadow-lg">
            <img 
              src="https://res.cloudinary.com/dhu5frqjj/image/upload/v1776038241/Celebrate_the_strength_and_resilience_of_women_who_uxgclk.jpg" 
              alt="Nosso Trabalho - Mulheres e Skincare" 
              className="w-full h-auto object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="leading-relaxed font-manrope text-[#AD5207] font-medium text-lg">
            Nosso trabalho começou ajudando mulheres a realizar tratamentos naturais de skincare, agora expandimos e ajudamos tanto homens quanto mulheres a conquistar a pele desejada, de forma funcional, eficaz e metodológica.
          </p>

            <div className="mt-16 pt-16 border-t border-border/50">
              <h2 className="font-heading text-4xl font-bold mb-8 text-black">BelaPele</h2>
              <div className="mb-8 rounded-2xl overflow-hidden shadow-xl">
                <img 
                  src="https://res.cloudinary.com/dhu5frqjj/image/upload/v1776038185/BelaPele_-_O_Segredo_da_Pele_Saud%C3%A1vel_yu6bjk.png" 
                  alt="BelaPele - O Segredo da Pele Saudável" 
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-4 mb-10">
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Este método tem ajudado centenas de pessoas a vencer a Acne e Manchas, juntamente com Cravos e Espinhas.
                </p>
                <p className="text-muted-foreground leading-relaxed text-lg font-medium">
                  Você pode experimentar o BelaPele, para alcançar uma pele limpa e saudável.
                </p>
              </div>
              <a 
                href="https://pagina-bela-pele-intermediaria-v5.vercel.app/"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "w-full h-14 text-lg font-bold rounded-xl border-primary text-primary hover:bg-primary/5 flex items-center justify-center transition-all shadow-md font-poppins"
                )}
              >
                OBTER BELAPELE <ChevronRight className="ml-2" />
              </a>
            </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-background border-t border-border">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="font-heading text-2xl font-bold mb-6 italic text-primary">BelaPele</h2>
          <div className="flex justify-center gap-6 mb-8 text-muted-foreground">
            <Smartphone className="w-5 h-5" />
            <Mail className="w-5 h-5" />
            <MapPin className="w-5 h-5" />
          </div>
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest leading-loose">
            © 2026 BelaPele - Todos os direitos reservados.<br />
            Este site não é afiliado ao Facebook ou Google.
          </p>
        </div>
      </footer>

      <NotificationToast />
    </div>
  );
}
