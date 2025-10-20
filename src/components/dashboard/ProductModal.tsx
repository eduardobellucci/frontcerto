import { useState, useEffect } from "react";
import { X, Upload, Link as LinkIcon } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface ProductModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product?: any;
  onSave: (data: any) => void;
}

const sizeOptions = ["P", "M", "G", "GG"];
const paymentOptions = ["Pix", "Cartão", "Boleto"];

export function ProductModal({ open, onOpenChange, product, onSave }: ProductModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    oldPrice: "",
    sizes: [] as string[],
    paymentMethods: [] as string[],
    imageUrl: "",
  });

  const [imagePreview, setImagePreview] = useState("");

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        price: product.price.toString(),
        oldPrice: product.oldPrice?.toString() || "",
        sizes: product.sizes,
        paymentMethods: product.paymentMethods,
        imageUrl: product.imageUrl,
      });
      setImagePreview(product.imageUrl);
    } else {
      setFormData({
        name: "",
        price: "",
        oldPrice: "",
        sizes: [],
        paymentMethods: [],
        imageUrl: "",
      });
      setImagePreview("");
    }
  }, [product, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.imageUrl) {
      alert('Por favor, adicione uma URL de imagem');
      return;
    }

    onSave({
      name: formData.name,
      price: parseFloat(formData.price),
      oldPrice: formData.oldPrice ? parseFloat(formData.oldPrice) : undefined,
      sizes: formData.sizes,
      paymentMethods: formData.paymentMethods,
      imageUrl: formData.imageUrl,
    });
  };

  const toggleSize = (size: string) => {
    setFormData((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  };

  const togglePayment = (method: string) => {
    setFormData((prev) => ({
      ...prev,
      paymentMethods: prev.paymentMethods.includes(method)
        ? prev.paymentMethods.filter((m) => m !== method)
        : [...prev.paymentMethods, method],
    }));
  };

  const handleImageUrlChange = (url: string) => {
    setFormData({ ...formData, imageUrl: url });
    setImagePreview(url);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {product ? "Editar Produto" : "Adicionar Produto"}
          </DialogTitle>
        </DialogHeader>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          {/* Image URL Input */}
          <div className="space-y-2">
            <Label>Imagem do Produto</Label>
            
            <Tabs defaultValue="url" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="url">
                  <LinkIcon className="w-4 h-4 mr-2" />
                  URL da Imagem
                </TabsTrigger>
                <TabsTrigger value="suggestions" disabled>
                  <Upload className="w-4 h-4 mr-2" />
                  Upload (Em breve)
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="url" className="space-y-4">
                <Input
                  type="url"
                  placeholder="https://exemplo.com/imagem.jpg"
                  value={formData.imageUrl}
                  onChange={(e) => handleImageUrlChange(e.target.value)}
                  required
                />
                
                <p className="text-xs text-muted-foreground">
                  💡 Dica: Use imagens do{" "}
                  <a 
                    href="https://unsplash.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    Unsplash
                  </a>
                  {" "}(gratuito e de alta qualidade)
                </p>

                {/* Preview */}
                {imagePreview && (
                  <div className="relative">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-48 object-cover rounded-lg"
                      onError={() => setImagePreview("")}
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      className="absolute top-2 right-2"
                      onClick={() => {
                        setFormData({ ...formData, imageUrl: "" });
                        setImagePreview("");
                      }}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                )}

                {/* Sugestões rápidas */}
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">Sugestões de imagens de moda:</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600",
                      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600",
                      "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600",
                      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600",
                    ].map((url, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleImageUrlChange(url)}
                        className="relative h-20 rounded-lg overflow-hidden border-2 border-border hover:border-primary transition-colors"
                      >
                        <img 
                          src={url} 
                          alt={`Sugestão ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="suggestions">
                <div className="text-center py-8 text-muted-foreground">
                  <Upload className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Upload de arquivos estará disponível em breve</p>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Product Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Nome do Produto</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Ex: Vestido Midi Floral"
              required
            />
          </div>

          {/* Prices */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Preço Atual (R$)</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="149.90"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="oldPrice">Preço Anterior (opcional)</Label>
              <Input
                id="oldPrice"
                type="number"
                step="0.01"
                min="0"
                value={formData.oldPrice}
                onChange={(e) => setFormData({ ...formData, oldPrice: e.target.value })}
                placeholder="199.90"
              />
            </div>
          </div>

          {/* Sizes */}
          <div className="space-y-2">
            <Label>Tamanhos Disponíveis</Label>
            <div className="flex flex-wrap gap-4">
              {sizeOptions.map((size) => (
                <div key={size} className="flex items-center space-x-2">
                  <Checkbox
                    id={`size-${size}`}
                    checked={formData.sizes.includes(size)}
                    onCheckedChange={() => toggleSize(size)}
                  />
                  <label
                    htmlFor={`size-${size}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {size}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Methods */}
          <div className="space-y-2">
            <Label>Formas de Pagamento</Label>
            <div className="flex flex-wrap gap-4">
              {paymentOptions.map((method) => (
                <div key={method} className="flex items-center space-x-2">
                  <Checkbox
                    id={`payment-${method}`}
                    checked={formData.paymentMethods.includes(method)}
                    onCheckedChange={() => togglePayment(method)}
                  />
                  <label
                    htmlFor={`payment-${method}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {method}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancelar
            </Button>
            <Button type="submit" className="flex-1">
              {product ? "Atualizar Produto" : "Salvar Produto"}
            </Button>
          </div>
        </motion.form>
      </DialogContent>
    </Dialog>
  );
}