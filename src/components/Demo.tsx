import { motion } from "framer-motion";
import demoCatalog from "@/assets/demo-catalog.jpg";

const Demo = () => {
  return (
    <section className="py-16 sm:py-24 bg-gradient-subtle">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Veja como fica seu{" "}
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              catálogo digital
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Um visual profissional que destaca seus produtos e conquista clientes.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-medium border-4 border-border/50">
            <img
              src={demoCatalog}
              alt="Demonstração do catálogo LinkStyle"
              className="w-full h-auto"
            />
            
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent pointer-events-none" />
          </div>

          {/* Features badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-3 mt-8"
          >
            {["Grid Responsivo", "Fotos em Alta", "Preços Destacados", "Estilo Personalizado"].map(
              (feature) => (
                <span
                  key={feature}
                  className="px-4 py-2 bg-card rounded-full text-sm font-medium border border-border shadow-sm"
                >
                  {feature}
                </span>
              )
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Demo;
