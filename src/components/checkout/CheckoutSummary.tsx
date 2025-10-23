import { ShoppingCart } from "lucide-react";

interface Product {
  name: string;
  price: number;
  imageUrl: string;
}

interface CheckoutSummaryProps {
  product: Product;
  discount?: number;
}

export const CheckoutSummary = ({ product, discount = 0 }: CheckoutSummaryProps) => {
  const subtotal = product.price;
  const discountAmount = (subtotal * discount) / 100;
  const total = subtotal - discountAmount;

  return (
    <div className="bg-card rounded-lg p-6 sticky top-6">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <ShoppingCart className="h-5 w-5" />
        Resumo do Pedido
      </h2>

      <div className="space-y-4">
        {/* Produto */}
        <div className="flex gap-4 pb-4 border-b">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-20 h-20 object-cover rounded"
          />
          <div className="flex-1">
            <h3 className="font-semibold text-sm">{product.name}</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Quantidade: 1
            </p>
          </div>
        </div>

        {/* Valores */}
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>R$ {subtotal.toFixed(2)}</span>
          </div>

          {discount > 0 && (
            <div className="flex justify-between text-green-600">
              <span>Desconto ({discount}%)</span>
              <span>- R$ {discountAmount.toFixed(2)}</span>
            </div>
          )}

          <div className="flex justify-between text-lg font-bold pt-2 border-t">
            <span>Total</span>
            <span className="text-primary">R$ {total.toFixed(2)}</span>
          </div>
        </div>

        {/* Badge de segurança */}
        <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 mt-4">
          <p className="text-xs text-green-700 dark:text-green-500 text-center">
            🔒 Pagamento 100% seguro via Mercado Pago
          </p>
        </div>
      </div>
    </div>
  );
};