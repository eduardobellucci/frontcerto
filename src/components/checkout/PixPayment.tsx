import { QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";

export const PixPayment = () => {
  return (
    <div className="space-y-4 mt-6">
      <div className="flex items-center gap-2 mb-4">
        <QrCode className="h-5 w-5 text-primary" />
        <h3 className="font-semibold">Pagamento via PIX</h3>
      </div>

      <div className="bg-card p-6 rounded-lg border text-center space-y-4">
        <div className="w-48 h-48 mx-auto bg-muted rounded-lg flex items-center justify-center">
          <QrCode className="h-24 w-24 text-muted-foreground" />
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold">
            O QR Code será gerado após confirmar o pedido
          </p>
          <p className="text-xs text-muted-foreground">
            Você terá 30 minutos para realizar o pagamento
          </p>
        </div>

        <div className="pt-4">
          <p className="text-xs text-muted-foreground">
            ✓ Aprovação imediata<br />
            ✓ Disponível 24h por dia<br />
            ✓ Sem taxas adicionais
          </p>
        </div>
      </div>
    </div>
  );
};