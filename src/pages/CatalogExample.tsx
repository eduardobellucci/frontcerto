import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowLeft, Instagram, Share2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Blusa Elegante Premium",
    price: 129.90,
    oldPrice: 189.90,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=600&fit=crop",
    tag: "Novo",
    sizes: ["P", "M", "G", "GG"],
    payment: "Pix, Cartão ou Boleto",
  },
  {
    id: 2,
    name: "Vestido Midi Floral",
    price: 249.90,
    oldPrice: 329.90,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=600&fit=crop",
    tag: "Destaque",
    sizes: ["P", "M", "G"],
    payment: "Pix, Cartão ou Boleto",
  },
  {
    id: 3,
    name: "Conjunto Alfaiataria",
    price: 399.90,
    oldPrice: 549.90,
    image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600&h=600&fit=crop",
    tag: "Destaque",
    sizes: ["P", "M", "G", "GG"],
    payment: "Pix, Cartão ou Boleto",
  },
  {
    id: 4,
    name: "Saia Plissada Moderna",
    price: 179.90,
    oldPrice: 229.90,
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&h=600&fit=crop",
    tag: "Novo",
    sizes: ["P", "M", "G"],
    payment: "Pix, Cartão ou Boleto",
  },
  {
    id: 5,
    name: "Blazer Oversized",
    price: 289.90,
    oldPrice: 389.90,
    image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600&h=600&fit=crop",
    tag: "Destaque",
    sizes: ["P", "M", "G", "GG"],
    payment: "Pix, Cartão ou Boleto",
  },
  {
    id: 6,
    name: "Top Cropped Bordado",
    price: 89.90,
    oldPrice: 129.90,
    image: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=600&h=600&fit=crop",
    tag: "Novo",
    sizes: ["P", "M", "G"],
    payment: "Pix, Cartão ou Boleto",
  },
];

const CatalogExample = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container mx-auto px-4 py-6 max-w-6xl"
      >
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Voltar</span>
        </button>
      </motion.div>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="container mx-auto px-4 py-8 max-w-6xl text-center"
      >
        {/* Profile Image */}
        <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full mx-auto mb-6 overflow-hidden border-4 border-primary/20 shadow-medium">
          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&h=200&fit=crop"
            alt="Moda Urbana by Luana"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Brand Name */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3">
          Moda Urbana by Luana
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Estilo que inspira confiança ✨
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
          <Button
            variant="default"
            size="lg"
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            <Instagram className="w-5 h-5" />
            Instagram
          </Button>
          <Button variant="outline" size="lg" className="gap-2">
            <Share2 className="w-5 h-5" />
            Compartilhar
          </Button>
        </div>
      </motion.section>

      {/* Products Section */}
      <section className="container mx-auto px-4 py-12 sm:py-16 max-w-6xl">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl sm:text-3xl font-bold text-center mb-10"
        >
          Produtos em Destaque
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-medium transition-all duration-300 border border-border group"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Tag */}
                <div className="absolute top-3 right-3 bg-primary/90 text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                  {product.tag}
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5 space-y-4">
                {/* Name */}
                <h3 className="font-semibold text-lg">{product.name}</h3>

                {/* Prices */}
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-primary">
                    R$ {product.price.toFixed(2)}
                  </span>
                  <span className="text-sm text-muted-foreground line-through">
                    R$ {product.oldPrice.toFixed(2)}
                  </span>
                </div>

                {/* Sizes */}
                <div>
                  <p className="text-xs text-muted-foreground mb-2">
                    Tamanhos disponíveis:
                  </p>
                  <div className="flex gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        className="px-3 py-1.5 border border-border rounded-lg text-sm hover:border-primary hover:text-primary transition-colors"
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Payment */}
                <p className="text-xs text-muted-foreground">{product.payment}</p>

                {/* Buy Button */}
                <Button
                  variant="hero"
                  className="w-full"
                  size="lg"
                >
                  Comprar Agora
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 text-center text-sm text-muted-foreground border-t border-border">
        <p>Criado com ❤️ usando LinkStyle</p>
      </footer>
    </div>
  );
};

export default CatalogExample;
