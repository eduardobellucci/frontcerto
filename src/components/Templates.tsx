import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const templates = [
  {
    name: "Boutique Elegance",
    username: "@boutiqueelegance",
    avatar: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=200&h=200&fit=crop",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    description: "Moda feminina premium",
    products: [
      {
        name: "Vestido Elegante",
        price: 249.90,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=300&fit=crop",
        sizes: ["P", "M", "G"],
      },
      {
        name: "Blusa Premium",
        price: 129.90,
        image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300&h=300&fit=crop",
        sizes: ["P", "M", "G"],
      },
    ],
  },
  {
    name: "Urban Street",
    username: "@urbanstreet",
    avatar: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&h=200&fit=crop",
    background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    description: "Street wear e estilo urbano",
    products: [
      {
        name: "Moletom Oversized",
        price: 189.90,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&h=300&fit=crop",
        sizes: ["M", "G", "GG"],
      },
      {
        name: "Tênis Limited",
        price: 399.90,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop",
        sizes: ["38", "40", "42"],
      },
    ],
  },
  {
    name: "Minimal Chic",
    username: "@minimalchic",
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop",
    background: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
    description: "Minimalismo e elegância",
    products: [
      {
        name: "Blazer Alfaiataria",
        price: 349.90,
        image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=300&h=300&fit=crop",
        sizes: ["P", "M", "G"],
      },
      {
        name: "Saia Plissada",
        price: 179.90,
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=300&h=300&fit=crop",
        sizes: ["P", "M", "G"],
      },
    ],
  },
];

const Templates = () => {
  const navigate = useNavigate();
  
  return (
    <section id="templates" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Templates prontos para{" "}
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              você começar
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Escolha um modelo, personalize e publique em minutos.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {templates.map((template, index) => (
            <motion.div
              key={template.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative"
            >
              {/* Phone mockup */}
              <div className="bg-card rounded-3xl p-4 shadow-medium border-2 border-border">
                <div className="bg-background rounded-2xl overflow-hidden shadow-card">
                  {/* Template preview */}
                  <div
                    className="px-6 py-6 text-center"
                    style={{ background: template.background }}
                  >
                    <div className="w-16 h-16 rounded-full mx-auto mb-2 border-4 border-white shadow-lg overflow-hidden">
                      <img
                        src={template.avatar}
                        alt={template.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1">
                      {template.name}
                    </h3>
                    <p className="text-xs text-white/90">
                      {template.description}
                    </p>
                  </div>

                  {/* Products Grid */}
                  <div className="p-3 bg-muted/30">
                    <div className="grid grid-cols-2 gap-2">
                      {template.products.map((product, i) => (
                        <div
                          key={i}
                          className="bg-background rounded-lg overflow-hidden shadow-sm border border-border"
                        >
                          {/* Product Image */}
                          <div className="relative aspect-square overflow-hidden">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          {/* Product Info */}
                          <div className="p-2 space-y-1">
                            <h4 className="text-xs font-semibold line-clamp-1">
                              {product.name}
                            </h4>
                            <p className="text-xs font-bold text-primary">
                              R$ {product.price.toFixed(2)}
                            </p>
                            <div className="flex gap-1">
                              {product.sizes.slice(0, 3).map((size) => (
                                <span
                                  key={size}
                                  className="text-[9px] px-1.5 py-0.5 border border-border rounded"
                                >
                                  {size}
                                </span>
                              ))}
                            </div>
                            <button className="w-full bg-primary text-primary-foreground text-[10px] py-1 rounded font-medium">
                              Comprar
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="px-3 py-2 text-center bg-background border-t border-border">
                    <p className="text-[9px] text-muted-foreground">
                      Criado com LinkStyle
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <Button
                variant="hero"
                className="w-full mt-4"
                size="lg"
                onClick={() => navigate("/exemplo")}
              >
                Usar este modelo
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">
            Todos os templates são 100% personalizáveis
          </p>
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => navigate("/exemplo")}
          >
            Ver todos os templates →
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Templates;
