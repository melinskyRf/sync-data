import { useState } from "react";
import { motion } from "framer-motion";
import { FadeIn } from "./ScrollSection";
import { BarChart3, RefreshCw, Zap, Brain, Code, Check } from "lucide-react";

const useCases = [
  {
    id: "analytics",
    label: "Analytics",
    title: "Agregue dados de múltiplas fontes",
    description: "Combine dados de produto, marketing e vendas em uma única view para dashboards em tempo real.",
    code: `// analytics.sync.ts
import { defineSync } from '@sync/core'

export default defineSync({
  name: 'unified-analytics',
  sources: ['postgres', 'stripe', 'mixpanel'],
  
  transform: sql\`
    SELECT 
      u.id,
      u.signup_date,
      COUNT(e.id) as total_events,
      SUM(p.amount) as lifetime_value
    FROM users u
    LEFT JOIN events e ON e.user_id = u.id
    LEFT JOIN payments p ON p.user_id = u.id
    GROUP BY u.id
  \`,
  
  destination: 'data-warehouse',
  schedule: 'realtime'
})`,
  },
  {
    id: "etl",
    label: "ETL Moderno",
    title: "Substitua pipelines legados",
    description: "Migre de Airflow/dbt para uma stack unificada com menos código e mais velocidade.",
    code: `// etl-pipeline.sync.ts
import { defineSync, transform } from '@sync/core'

const cleanUsers = transform('clean-users', {
  input: 'raw.users',
  steps: [
    normalize('email', lowercase()),
    dedupe('email'),
    validate(userSchema),
  ]
})

const enrichUsers = transform('enrich-users', {
  input: cleanUsers,
  steps: [
    lookup('clearbit', ['company', 'role']),
    geocode('ip_address'),
  ]
})

export default defineSync({
  pipeline: [cleanUsers, enrichUsers],
  destination: 'warehouse.users_enriched'
})`,
  },
  {
    id: "realtime",
    label: "Real-time",
    title: "Eventos em milissegundos",
    description: "Capture mudanças no banco de dados e propague para toda sua stack instantaneamente.",
    code: `// realtime-events.sync.ts
import { defineSync, cdc } from '@sync/core'

export default defineSync({
  name: 'order-events',
  
  source: cdc('postgres', {
    table: 'orders',
    operations: ['INSERT', 'UPDATE'],
  }),
  
  transform: (event) => ({
    type: event.operation,
    orderId: event.data.id,
    status: event.data.status,
    timestamp: event.timestamp,
  }),
  
  destinations: [
    webhook('https://api.slack.com/...'),
    queue('order-notifications'),
    cache('redis', { ttl: '5m' }),
  ]
})`,
  },
  {
    id: "ai",
    label: "AI/ML",
    title: "Feature stores para ML",
    description: "Mantenha features atualizadas para seus modelos de machine learning.",
    code: `// feature-store.sync.ts
import { defineSync, features } from '@sync/core'

export default defineSync({
  name: 'user-features',
  
  features: [
    features.numeric('purchase_count_30d', sql\`
      SELECT COUNT(*) FROM orders 
      WHERE user_id = :user_id 
      AND created_at > NOW() - INTERVAL '30 days'
    \`),
    
    features.categorical('segment', sql\`
      CASE 
        WHEN ltv > 1000 THEN 'high-value'
        WHEN ltv > 100 THEN 'medium-value'
        ELSE 'low-value'
      END
    \`),
    
    features.embedding('interests', {
      model: 'openai/text-embedding-3-small',
      input: 'user.bio'
    }),
  ],
  
  destination: 'feature-store',
  freshness: '1h'
})`,
  },
];

export const DocsSection = () => {
  const [activeTab, setActiveTab] = useState("analytics");
  const activeCase = useCases.find((c) => c.id === activeTab)!;

  return (
    <section className="py-32 relative">
      <div className="absolute inset-0 grain pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="container mx-auto px-6">
        <FadeIn className="mb-12">
          <p className="text-sm font-mono uppercase tracking-wider text-primary mb-4 flex items-center gap-2">
            <Code className="w-4 h-4" />
            Casos de uso
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight max-w-3xl">
            Uma ferramenta.
            <span className="text-muted-foreground"> Infinitas possibilidades.</span>
          </h2>
        </FadeIn>

        {/* Tabs */}
        <FadeIn delay={0.1}>
          <div className="flex flex-wrap gap-2 mb-8">
            {useCases.map((useCase) => {
              const icons: Record<string, React.ElementType> = {
                analytics: BarChart3,
                etl: RefreshCw,
                realtime: Zap,
                ai: Brain,
              };
              const Icon = icons[useCase.id];
              return (
                <button
                  key={useCase.id}
                  onClick={() => setActiveTab(useCase.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                    activeTab === useCase.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {useCase.label}
                </button>
              );
            })}
          </div>
        </FadeIn>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          <FadeIn delay={0.2}>
            <motion.div
              key={activeCase.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-2xl font-semibold mb-3">{activeCase.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {activeCase.description}
              </p>

              <div className="space-y-3">
                {[
                  "Tipagem TypeScript completa",
                  "Hot reload em desenvolvimento",
                  "Testes integrados",
                  "Deploy com um comando",
                ].map((feature) => (
                  <div key={feature} className="flex items-center gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <motion.div
              key={activeCase.id + "-code"}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden"
            >
              {/* Window header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border/50 bg-card/80">
                <div className="w-3 h-3 rounded-full bg-destructive/60" />
                <div className="w-3 h-3 rounded-full bg-accent/60" />
                <div className="w-3 h-3 rounded-full bg-primary/60" />
                <span className="ml-3 text-xs text-muted-foreground font-mono">
                  {activeCase.id}.sync.ts
                </span>
              </div>

              {/* Code content */}
              <div className="p-4 overflow-x-auto max-h-[400px] overflow-y-auto">
                <pre className="text-sm font-mono">
                  {activeCase.code.split("\n").map((line, i) => (
                    <div key={i} className="leading-relaxed">
                      <span className="text-muted-foreground/40 select-none mr-4 inline-block w-5 text-right">
                        {i + 1}
                      </span>
                      <span
                        className={
                          line.trim().startsWith("//")
                            ? "text-muted-foreground/60"
                            : line.includes("export") || line.includes("import")
                            ? "text-primary"
                            : line.includes("'") || line.includes('"') || line.includes("`")
                            ? "text-accent"
                            : "text-foreground/80"
                        }
                      >
                        {line}
                      </span>
                    </div>
                  ))}
                </pre>
              </div>
            </motion.div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
