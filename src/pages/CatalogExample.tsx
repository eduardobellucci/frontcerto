import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowLeft, Instagram, Share2 } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { productService } from "@/services/productService";
import { useToast } from "@/hooks/use-toast";

const CatalogExample = () => {
  const navigate = useNavigate();
  const { slug } = useParams(); // Para rota dinâmica /:slug
  const { toast } = useToast();
  const [store, setStore] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Se não tiver slug na URL, usa um exemplo padrão
    const storeSlug = slug || 'exemplo';
    fetchCatalog(storeSlug);
  }, [slug]);

  const fetchCatalog = async (storeSlug: string) => {
    try {
      setIsLoading(true);
      const response = await productService.getPublicProducts(storeSlug);
      
      if (response.success) {
        setStore(response.data.store);
        setProducts(response.data.products);
      }
    } catch (error: any) {
      console.error('Erro ao buscar catálogo:', error);
      
      if (error.response?.status === 404) {
        toast({
          title: "Loja não encontrada",
          description: "Esta loja não existe ou foi removida",
          variant: "destructive"
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: store?.name || 'LinkStyle',
          text: store?.bio || 'Confira meus produtos!',
          url: url
        });
      } catch (error) {
        console.log('Compartilhamento cancelado');
      }
    } else {
      // Fallback: copiar para clipboard
      navigator.clipboard.writeText(url);
      toast({
        title: "Link copiado!",
        description: "O link foi copiado para a área de transferência",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!store) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h1 className="text-2xl font-bold mb-4">Loja não encontrada</h1>
        <p className="text-muted-foreground mb-6">
          Esta loja não existe ou foi removida
        </p>
        <Button onClick={() => navigate('/')}>
          Voltar para Home
        </Button>
      </div>
    );
  }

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
        style={{ 
          '--primary': store.primaryColor 
        } as React.CSSProperties}
      >
        {/* Profile Image */}
        {store.logoUrl && (
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full mx-auto mb-6 overflow-hidden border-4 border-primary/20 shadow-medium">
            <img
              src={store.logoUrl}
              alt={store.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        )}

        {/* Brand Name */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3">
          {store.name}
        </h1>

        {/* Subtitle */}
        {store.bio && (
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {store.bio}
          </p>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
          <Button
            variant="default"
            size="lg"
            className="gap-2"
            style={{ backgroundColor: store.primaryColor }}
          >
            <Instagram className="w-5 h-5" />
            Instagram
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="gap-2"
            onClick={handleShare}
          >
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

        {products.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">
            Nenhum produto disponível no momento
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-medium transition-all duration-300 border border-border group"
              >
                {/* Product Image */}
                <div className="relative overflow-hidden aspect-square">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.src = 'https://via.placeholder.com/400';
                    }}
                  />
                </div>

                {/* Product Info */}
                <div className="p-5 space-y-4">
                  {/* Name */}
                  <h3 className="font-semibold text-lg">{product.name}</h3>

                  {/* Prices */}
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold" style={{ color: store.primaryColor }}>
                      R$ {product.price.toFixed(2)}
                    </span>
                    {product.oldPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        R$ {product.oldPrice.toFixed(2)}
                      </span>
                    )}
                  </div>

                  {/* Sizes */}
                  {product.sizes.length > 0 && (
                    <div>
                      <p className="text-xs text-muted-foreground mb-2">
                        Tamanhos disponíveis:
                      </p>
                      <div className="flex gap-2">
                        {product.sizes.map((size: string) => (
                          <button
                            key={size}
                            className="px-3 py-1.5 border border-border rounded-lg text-sm hover:border-primary hover:text-primary transition-colors"
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Payment */}
                  <p className="text-xs text-muted-foreground">
                    {product.paymentMethods.join(', ')}
                  </p>

                  {/* Buy Button */}
                  <Button
                    variant="default"
                    className="w-full"
                    size="lg"
                    style={{ backgroundColor: store.primaryColor }}
                  >
                    Comprar Agora
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 text-center text-sm text-muted-foreground border-t border-border">
        <p>Criado com ❤️ usando <strong>LinkStyle</strong></p>
      </footer>
    </div>
  );
};

export default CatalogExample;