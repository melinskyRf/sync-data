import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FadeIn } from "./ScrollSection";
import { ArrowRight, Github } from "lucide-react";

export const CTASection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section ref={ref} className="py-32 relative">
      <div className="absolute inset-0 grain pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/8 via-primary/3 to-transparent" />
      <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[150px] bg-primary/10" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <motion.div style={{ opacity }} className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight mb-6">
              Pronto para simplificar
              <br />
              <span className="text-gradient">sua stack de dados?</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
              Comece em 5 minutos. Sem cartão de crédito. 
              Cancele quando quiser.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="flex flex-wrap justify-center gap-4 mb-16">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium flex items-center gap-2 group"
              >
                Criar conta grátis
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 rounded-lg border border-border font-medium flex items-center gap-2 hover:bg-secondary transition-colors"
              >
                <Github className="w-4 h-4" />
                Ver no GitHub
              </motion.button>
            </div>
          </FadeIn>

          {/* Trust badges */}
          <FadeIn delay={0.3}>
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground">
              <span className="font-mono">SOC 2 Type II</span>
              <div className="w-px h-4 bg-border hidden sm:block" />
              <span className="font-mono">GDPR Ready</span>
              <div className="w-px h-4 bg-border hidden sm:block" />
              <span className="font-mono">99.99% SLA</span>
            </div>
          </FadeIn>
        </div>
      </motion.div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-border/30">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-primary/20 flex items-center justify-center">
                <span className="text-primary font-semibold text-xs">S</span>
              </div>
              <span className="font-medium text-foreground">Sync</span>
              <span>© 2025</span>
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-foreground transition-colors">Docs</a>
              <a href="#" className="hover:text-foreground transition-colors">Changelog</a>
              <a href="#" className="hover:text-foreground transition-colors">Privacidade</a>
              <a href="#" className="hover:text-foreground transition-colors">Status</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
