import { useState } from "react";
import { X } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { orderService } from "@/services/orderService";

interface OrderDrawerProps {
  order: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdate: () => void;
}

export function OrderDrawer({ order, open, onOpenChange, onUpdate }: OrderDrawerProps) {
  const [status, setStatus] = useState(order.status);
  const [isUpdating, setIsUpdating] = useState(false);
  const { toast } = useToast();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      pending: "Pendente",
      paid: "Pago",
      shipped: "Enviado",
      delivered: "Entregue",
      cancelled: "Cancelado"
    };
    return labels[status] || status;
  };

  const handleUpdateStatus = async () => {
    try {
      setIsUpdating(true);
      
      await orderService.updateOrderStatus(order._id, status);
      
      toast({
        title: "Status atualizado",
        description: `O pedido foi atualizado para ${getStatusLabel(status)}.`,
      });

      onUpdate();
      onOpenChange(false);
    } catch (error: any) {
      console.error('Erro ao atualizar status:', error);
      toast({
        title: "Erro",
        description: error.response?.data?.message || "Não foi possível atualizar o status",
        variant: "destructive"
      });
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Pedido #{order.orderNumber}</SheetTitle>
        </SheetHeader>

        <div className="space-y-6 mt-6">
          {/* Customer Info */}
          <div>
            <h3 className="font-semibold mb-2">Cliente</h3>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
              <div className="w-12 h-12 rounded-full bg-gradient-primary" />
              <div>
                <p className="font-medium">{order.customer.name}</p>
                <p className="text-sm text-muted-foreground">{order.customer.email}</p>
                <p className="text-sm text-muted-foreground">{order.customer.phone}</p>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div>
            <h3 className="font-semibold mb-3">Produtos</h3>
            <div className="space-y-3">
              {order.items.map((item: any, index: number) => (
                <div
                  key={index}
                  className="flex gap-3 p-3 rounded-lg bg-muted/50"
                >
                  <img 
                    src={item.productImage} 
                    alt={item.productName}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div className="flex-1">
                    <p className="font-medium">{item.productName}</p>
                    <p className="text-sm text-muted-foreground">
                      {item.size && `Tamanho: ${item.size} • `}
                      Qtd: {item.quantity}
                    </p>
                    <p className="font-semibold text-primary">{formatCurrency(item.price)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Total */}
          <div className="p-4 rounded-lg bg-primary/5 border border-primary/10">
            <div className="flex justify-between items-center">
              <span className="font-semibold">Total do Pedido</span>
              <span className="text-2xl font-bold text-primary">
                {formatCurrency(order.total)}
              </span>
            </div>
          </div>

          {/* Delivery Address */}
          <div>
            <h3 className="font-semibold mb-2">Endereço de Entrega</h3>
            <div className="p-3 rounded-lg bg-muted/50">
              <p className="text-sm">
                {order.customer.address.street}, {order.customer.address.number}
                {order.customer.address.complement && ` - ${order.customer.address.complement}`}
              </p>
              <p className="text-sm">
                {order.customer.address.neighborhood} - {order.customer.address.city}/{order.customer.address.state}
              </p>
              <p className="text-sm">CEP: {order.customer.address.zipCode}</p>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <h3 className="font-semibold mb-2">Forma de Pagamento</h3>
            <Badge variant="outline">{order.paymentMethod}</Badge>
          </div>

          {/* Status */}
          <div>
            <h3 className="font-semibold mb-3">Status do Pedido</h3>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">Pendente</SelectItem>
                <SelectItem value="paid">Pago</SelectItem>
                <SelectItem value="shipped">Enviado</SelectItem>
                <SelectItem value="delivered">Entregue</SelectItem>
                <SelectItem value="cancelled">Cancelado</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Notes */}
          {order.notes && (
            <div>
              <h3 className="font-semibold mb-2">Observações</h3>
              <p className="text-sm text-muted-foreground p-3 rounded-lg bg-muted/50">
                {order.notes}
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Fechar
            </Button>
            <Button 
              onClick={handleUpdateStatus} 
              className="flex-1"
              disabled={isUpdating || status === order.status}
            >
              {isUpdating ? 'Atualizando...' : 'Atualizar Status'}
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}