import { motion } from "framer-motion";
import { FadeIn } from "./ScrollSection";
import { Database, CreditCard, ShoppingCart, Users, BarChart3, Layers, Warehouse, Radio, HardDrive, Cloud, Link2, ArrowRight } from "lucide-react";

const integrations = [
  { name: "PostgreSQL", category: "Database", icon: Database },
  { name: "MongoDB", category: "Database", icon: Database },
  { name: "MySQL", category: "Database", icon: Database },
  { name: "Stripe", category: "Payments", icon: CreditCard },
  { name: "Shopify", category: "Commerce", icon: ShoppingCart },
  { name: "Salesforce", category: "CRM", icon: Users },
  { name: "HubSpot", category: "CRM", icon: Users },
  { name: "Mixpanel", category: "Analytics", icon: BarChart3 },
  { name: "Amplitude", category: "Analytics", icon: BarChart3 },
  { name: "Segment", category: "CDP", icon: Layers },
  { name: "Snowflake", category: "Warehouse", icon: Warehouse },
  { name: "BigQuery", category: "Warehouse", icon: Warehouse },
  { name: "Redshift", category: "Warehouse", icon: Warehouse },
  { name: "Kafka", category: "Streaming", icon: Radio },
  { name: "Redis", category: "Cache", icon: HardDrive },
  { name: "S3", category: "Storage", icon: Cloud },
];

const IntegrationCard = ({ name, category, icon: Icon, index }: { name: string; category: string; icon: React.ElementType; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay: index * 0.03 }}
    whileHover={{ y: -4, transition: { duration: 0.2 } }}
    className="group p-4 rounded-xl border border-border/50 bg-card/30 hover:bg-card/60 hover:border-primary/30 transition-all duration-300"
  >
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="font-medium text-sm group-hover:text-primary transition-colors">{name}</p>
        <p className="text-xs text-muted-foreground">{category}</p>
      </div>
    </div>
  </motion.div>
);

export const IntegrationsSection = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 grain pointer-events-none" />
      
      {/* Green gradient accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[200px] bg-primary/8" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="container mx-auto px-6 relative">
        <FadeIn className="text-center mb-16">
          <p className="text-sm font-mono uppercase tracking-wider text-primary mb-4 flex items-center justify-center gap-2">
            <Link2 className="w-4 h-4" />
            50+ Conectores
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight mb-4">
            Conecte qualquer fonte.
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            De bancos de dados a APIs, de warehouses a ferramentas SaaS. 
            Novos conectores toda semana.
          </p>
        </FadeIn>

        {/* Integration grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-3 mb-12">
          {integrations.map((integration, index) => (
            <IntegrationCard
              key={integration.name}
              name={integration.name}
              category={integration.category}
              icon={integration.icon}
              index={index}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <FadeIn delay={0.2}>
          <div className="text-center">
            <p className="text-muted-foreground mb-4">
              Não encontrou sua integração?
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button className="px-5 py-2.5 rounded-lg border border-border text-sm font-medium hover:bg-secondary transition-colors flex items-center gap-2">
                Ver todos conectores
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="px-5 py-2.5 rounded-lg border border-primary/30 text-primary text-sm font-medium hover:bg-primary/10 transition-colors">
                Solicitar integração
              </button>
            </div>
          </div>
        </FadeIn>

        {/* Stats */}
        <FadeIn delay={0.3}>
          <div className="mt-20 grid grid-cols-3 gap-8 max-w-2xl mx-auto text-center">
            {[
              { value: "50+", label: "Conectores" },
              { value: "2B+", label: "Rows sincronizadas/mês" },
              { value: "<100ms", label: "Latência média" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl md:text-3xl font-semibold text-gradient font-mono mb-1">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
