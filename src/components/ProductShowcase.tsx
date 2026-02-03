import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FadeIn } from "./ScrollSection";

const codeExample = `// sync.config.ts
export default defineConfig({
  sources: {
    postgres: {
      type: "postgresql",
      connection: process.env.DATABASE_URL,
    },
    stripe: {
      type: "api",
      endpoint: "https://api.stripe.com/v1",
    },
  },
  transforms: [
    sql\`
      SELECT 
        users.id,
        users.email,
        SUM(payments.amount) as ltv
      FROM postgres.users
      JOIN stripe.payments ON ...
    \`,
  ],
})`;

export const ProductShowcase = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const codeY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={ref} className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 grain pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[200px] bg-primary/5" />

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn direction="left">
            <p className="text-sm font-mono uppercase tracking-wider text-accent mb-4">
              Developer Experience
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-6">
              Config como código.
              <br />
              <span className="text-muted-foreground">Deploy com um comando.</span>
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Defina suas conexões, transformações e destinos em um único arquivo TypeScript. 
              Sem UI complexa, sem cliques infinitos. Versione no Git, revise em PR.
            </p>

            <div className="space-y-4">
              {[
                { metric: "10x", label: "mais rápido que ETL tradicional" },
                { metric: "<100ms", label: "latência média de sync" },
                { metric: "99.99%", label: "uptime nos últimos 12 meses" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-baseline gap-3">
                  <span className="text-2xl font-semibold text-primary font-mono">
                    {stat.metric}
                  </span>
                  <span className="text-sm text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </div>
          </FadeIn>

          <motion.div style={{ y: codeY }} className="relative">
            <div className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
              {/* Window controls */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border/50">
                <div className="w-3 h-3 rounded-full bg-destructive/60" />
                <div className="w-3 h-3 rounded-full bg-accent/60" />
                <div className="w-3 h-3 rounded-full bg-primary/60" />
                <span className="ml-3 text-xs text-muted-foreground font-mono">sync.config.ts</span>
              </div>
              
              {/* Code */}
              <pre className="p-4 overflow-x-auto">
                <code className="text-sm font-mono text-muted-foreground">
                  {codeExample.split('\n').map((line, i) => (
                    <div key={i} className="leading-relaxed">
                      <span className="text-muted-foreground/40 select-none mr-4 inline-block w-4 text-right">
                        {i + 1}
                      </span>
                      <span className={
                        line.includes('//') ? 'text-muted-foreground/60' :
                        line.includes('export') || line.includes('const') ? 'text-primary' :
                        line.includes(':') && !line.includes('http') ? 'text-foreground' :
                        'text-muted-foreground'
                      }>
                        {line}
                      </span>
                    </div>
                  ))}
                </code>
              </pre>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
