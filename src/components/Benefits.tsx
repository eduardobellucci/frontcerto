import { motion } from "framer-motion";
import { Palette, Zap, CreditCard, Link } from "lucide-react";

const benefits = [
  {
    icon: Zap,
    title: "Monte seu catálogo em minutos",
    description: "Interface intuitiva que permite criar seu mini-site profissional rapidamente, sem complicação.",
  },
  {
    icon: Palette,
    title: "Personalize cores, fontes e estilos",
    description: "Adapte cada detalhe para refletir a identidade da sua marca e impressionar seus clientes.",
  },
  {
    icon: CreditCard,
    title: "Vendas diretas via Pix ou cartão",
    description: "Integração simples com métodos de pagamento para vender seus produtos diretamente.",
  },
  {
    icon: Link,
    title: "Link único para sua bio",
    description: "Um único link na bio do Instagram que leva seus seguidores ao seu catálogo completo.",
  },
];

const Benefits = () => {
  return (
    <section id="recursos" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Tudo que você precisa para{" "}
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              vender online
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ferramentas profissionais para empreendedores de moda que querem crescer.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card rounded-2xl p-6 sm:p-8 shadow-card hover:shadow-medium transition-all duration-300 border border-border"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-accent flex items-center justify-center mb-4 sm:mb-6">
                <benefit.icon className="w-6 h-6 sm:w-7 sm:h-7 text-foreground" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3">
                {benefit.title}
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
