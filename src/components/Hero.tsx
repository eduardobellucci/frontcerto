import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroMockup from "@/assets/hero-mockup.jpg";

const Hero = () => {
  const navigate = useNavigate();
  
  return (
    <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-subtle -z-10" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 sm:space-y-8"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              O seu catálogo de moda{" "}
              <span className="bg-gradient-hero bg-clip-text text-transparent">
                profissional
              </span>{" "}
              — direto na bio.
            </h1>
            
            <p className="text-lg sm:text-xl text-muted-foreground max-w-xl">
              Crie um mini-site elegante e personalizável para exibir seus produtos, 
              cores e estilo — sem precisar saber programar.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" className="text-base sm:text-lg">
                Criar conta grátis
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="text-base sm:text-lg"
                onClick={() => navigate("/exemplo")}
              >
                Ver exemplos
              </Button>
            </div>

            {/* Free notice */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <Check className="w-5 h-5 text-primary" />
              <span>Comece grátis, sem cartão de crédito.</span>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="relative rounded-2xl overflow-hidden shadow-medium"
            >
              <img
                src={heroMockup}
                alt="LinkStyle mini-site preview"
                className="w-full h-auto"
              />
            </motion.div>
            
            {/* Floating elements */}
            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-accent rounded-full blur-3xl opacity-50"
            />
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-8 -left-8 w-40 h-40 bg-primary/20 rounded-full blur-3xl opacity-50"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
