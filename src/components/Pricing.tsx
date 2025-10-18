import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Grátis",
    price: "R$ 0",
    period: "/mês",
    description: "Para começar e testar",
    features: [
      "1 mini-site",
      "Até 20 produtos",
      "Templates básicos",
      "Link personalizado",
    ],
    cta: "Começar grátis",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "R$ 29",
    period: "/mês",
    description: "Para empreendedores",
    features: [
      "Mini-sites ilimitados",
      "Produtos ilimitados",
      "Todos os templates",
      "Domínio personalizado",
      "Analytics avançado",
      "Suporte prioritário",
    ],
    cta: "Começar teste grátis",
    highlighted: true,
  },
  {
    name: "Studio",
    price: "R$ 79",
    period: "/mês",
    description: "Para marcas e estúdios",
    features: [
      "Tudo do Pro",
      "Multi-usuários",
      "API de integração",
      "White-label",
      "Suporte dedicado",
      "Consultoria mensal",
    ],
    cta: "Falar com vendas",
    highlighted: false,
  },
];

const Pricing = () => {
  return (
    <section id="planos" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Planos para todos os{" "}
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              tamanhos
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Escolha o plano ideal para o momento do seu negócio.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative rounded-2xl p-6 sm:p-8 border-2 transition-all duration-300 ${
                plan.highlighted
                  ? "border-primary bg-gradient-to-b from-card to-accent/20 shadow-medium scale-105"
                  : "border-border bg-card shadow-card hover:shadow-medium"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-hero text-primary-foreground text-sm font-semibold rounded-full">
                  Mais Popular
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                <div className="flex items-end justify-center gap-1">
                  <span className="text-4xl sm:text-5xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground mb-2">{plan.period}</span>
                </div>
              </div>

              <Button
                variant={plan.highlighted ? "hero" : "outline"}
                className="w-full mb-6"
                size="lg"
              >
                {plan.cta}
              </Button>

              <div className="space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground/80">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-8"
        >
          <Button variant="link" className="text-base">
            Ver comparação completa de planos →
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
