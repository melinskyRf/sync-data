import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FadeIn } from "./ScrollSection";
import { Zap, Database, GitBranch, Lock, ArrowRight } from "lucide-react";

const features = [
  {
    icon: Database,
    title: "Conecte qualquer fonte",
    description: "PostgreSQL, MongoDB, APIs REST, webhooks. Conectores prontos para mais de 50 fontes.",
    tag: "Integrações",
  },
  {
    icon: GitBranch,
    title: "Transforme com SQL",
    description: "Use SQL familiar para transformar dados. Preview em tempo real, versionamento automático.",
    tag: "Transform",
  },
  {
    icon: Zap,
    title: "Sync em milissegundos",
    description: "Change data capture nativo. Seus dados sincronizados em menos de 100ms.",
    tag: "Real-time",
  },
  {
    icon: Lock,
    title: "Seguro por padrão",
    description: "SOC 2 Type II. Criptografia E2E. Controle granular de acesso por coluna.",
    tag: "Enterprise",
  },
];

export const StorySection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.3, 1, 1, 0.3]);

  return (
    <section ref={ref} className="py-32 relative">
      <div className="absolute inset-0 grain pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <motion.div style={{ opacity }} className="container mx-auto px-6">
        <FadeIn className="mb-20">
          <p className="text-sm font-mono uppercase tracking-wider text-primary mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Por que Sync
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight max-w-3xl">
            A stack moderna de dados é fragmentada. 
            <span className="text-muted-foreground"> Nós simplificamos.</span>
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-4">
          {features.map((feature, index) => (
            <FadeIn key={feature.title} delay={index * 0.1}>
              <div className="group p-6 rounded-xl border border-border/50 bg-card/30 hover:bg-card/60 hover:border-primary/30 transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2.5 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    {feature.tag}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors flex items-center gap-2">
                  {feature.title}
                  <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
