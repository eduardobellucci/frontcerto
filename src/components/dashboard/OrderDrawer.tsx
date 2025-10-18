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

interface OrderDrawerProps {
  order: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OrderDrawer({ order, open, onOpenChange }: OrderDrawerProps) {
  const [status, setStatus] = useState(order.status);
  const { toast } = useToast();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  const handleUpdateStatus = () => {
    console.log("Atualizar status:", { orderId: order.id, newStatus: status });
    toast({
      title: "Status atualizado",
      description: `O pedido #${order.id} foi atualizado para ${status}.`,
    });
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Pedido #{order.id}</SheetTitle>
        </SheetHeader>

        <div className="space-y-6 mt-6">
          {/* Customer Info */}
          <div>
            <h3 className="font-semibold mb-2">Cliente</h3>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
              <div className="w-12 h-12 rounded-full bg-gradient-primary" />
              <div>
                <p className="font-medium">{order.customer}</p>
                <p className="text-sm text-muted-foreground">{order.date}</p>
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
                  className="flex justify-between items-start p-3 rounded-lg bg-muted/50"
                >
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Tamanho: {item.size} • Qtd: {item.quantity}
                    </p>
                  </div>
                  <p className="font-semibold">{formatCurrency(item.price)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Total */}
          <div className="p-4 rounded-lg bg-primary/5 border border-primary/10">
            <div className="flex justify-between items-center">
              <span className="font-semibold">Total do Pedido</span>
              <span className="text-2xl font-bold text-primary">
                {formatCurrency(order.value)}
              </span>
            </div>
          </div>

          {/* Delivery Address */}
          <div>
            <h3 className="font-semibold mb-2">Endereço de Entrega</h3>
            <div className="p-3 rounded-lg bg-muted/50">
              <p className="text-sm">{order.address}</p>
            </div>
          </div>

          {/* Status */}
          <div>
            <h3 className="font-semibold mb-3">Status do Pedido</h3>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Pago">Pago</SelectItem>
                <SelectItem value="Enviado">Enviado</SelectItem>
                <SelectItem value="Entregue">Entregue</SelectItem>
                <SelectItem value="Cancelado">Cancelado</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Fechar
            </Button>
            <Button onClick={handleUpdateStatus} className="flex-1">
              Atualizar Status
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
