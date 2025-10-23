import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { ShoppingCart, ArrowLeft } from "lucide-react";

interface Store {
  _id: string;
  name: string;
  bio: string;
  slug: string;
  logoUrl?: string;
  primaryColor: string;
}

interface Product {
  _id: string;
  name: string;
  price: number;
  oldPrice?: number;
  imageUrl: string;
  sizes?: string[];
  paymentMethods?: string[];
}

const CatalogExample = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [store, setStore] = useState<Store | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetchCatalog(slug);
    }
  }, [slug]);

  const fetchCatalog = async (storeSlug: string) => {
    try {
      setIsLoading(true);
      
      console.log('🔍 Buscando loja:', storeSlug);
      
      // 👇 URL CORRETA QUE ESTAVA FUNCIONANDO
      const response = await api.get(`/store/${storeSlug}`);
      
      console.log('✅ Resposta:', response.data);
      
      if (response.data.success) {
        setStore(response.data.data.store);
        setProducts(response.data.data.products);
      }
    } catch (error: any) {
      console.error('❌ Erro:', error);
      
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

  const handleAddToCart = (product: Product) => {
    navigate(`/checkout/${product._id}`);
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
        <h1 className="text-2xl font-bold mb-2">Loja não encontrada</h1>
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
      {/* Header da Loja */}
      <div 
        className="w-full py-8 px-4"
        style={{ backgroundColor: store.primaryColor }}
      >
        <div className="max-w-4xl mx-auto">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="mb-4 text-white hover:text-white/90"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar
          </Button>
          
          <div className="flex items-center gap-4">
            {store.logoUrl && (
              <img
                src={store.logoUrl}
                alt={store.name}
                className="w-20 h-20 rounded-full object-cover border-4 border-white"
              />
            )}
            <div className="text-white">
              <h1 className="text-3xl font-bold">{store.name}</h1>
              {store.bio && (
                <p className="text-white/90 mt-2">{store.bio}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Grid de Produtos */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              Esta loja ainda não possui produtos
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product._id}
                className="bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                  
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-2xl font-bold text-primary">
                      R$ {product.price.toFixed(2)}
                    </span>
                    {product.oldPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        R$ {product.oldPrice.toFixed(2)}
                      </span>
                    )}
                  </div>

                  {product.sizes && product.sizes.length > 0 && (
                    <div className="mb-3">
                      <p className="text-sm text-muted-foreground mb-1">
                        Tamanhos: {product.sizes.join(', ')}
                      </p>
                    </div>
                  )}

                  <Button
                    onClick={() => handleAddToCart(product)}
                    className="w-full"
                    style={{ backgroundColor: store.primaryColor }}
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Comprar
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CatalogExample;
