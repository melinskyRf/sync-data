import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FadeIn } from "./ScrollSection";
import { Check } from "lucide-react";

const testimonials = [
  {
    quote: "Migramos de 3 ferramentas diferentes para o Sync. O time de dados agora entrega em dias, não semanas.",
    author: "Marina Silva",
    role: "Head of Data @ Nubank",
  },
  {
    quote: "A experiência de desenvolvedor é absurda. Finalmente uma ferramenta de dados que pensa como dev.",
    author: "Lucas Mendes",
    role: "Staff Engineer @ iFood",
  },
];

export const TimelineSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.5, 1, 1, 0.5]);

  return (
    <section ref={ref} className="py-32 relative">
      <div className="absolute inset-0 grain pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <motion.div style={{ opacity }} className="container mx-auto px-6">
        <FadeIn className="text-center mb-20">
          <p className="text-sm font-mono uppercase tracking-wider text-primary mb-4">
            Confiado por times de alto impacto
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
            De startups a enterprise.
          </h2>
        </FadeIn>

        {/* Testimonials */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {testimonials.map((item, i) => (
            <FadeIn key={item.author} delay={i * 0.1}>
              <div className="p-8 rounded-xl border border-primary/20 bg-card/30 hover:border-primary/40 transition-colors">
                <p className="text-lg mb-6 leading-relaxed">"{item.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary" />
                  <div>
                    <p className="font-medium text-sm">{item.author}</p>
                    <p className="text-xs text-muted-foreground">{item.role}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Pricing preview */}
        <FadeIn>
          <div className="max-w-3xl mx-auto">
            <div className="p-8 rounded-xl border border-primary/30 bg-primary/5 text-center">
              <p className="text-sm font-mono uppercase tracking-wider text-primary mb-3">
                Preço simples
              </p>
              <h3 className="text-2xl font-semibold mb-2">
                Grátis até 10M de rows/mês
              </h3>
              <p className="text-muted-foreground mb-6">
                Depois, R$0,10 por milhão de rows. Sem surpresas.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
                {["Unlimited sources", "Real-time sync", "SOC 2 compliant", "Suporte prioritário"].map((f) => (
                  <span key={f} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </motion.div>
    </section>
  );
};
