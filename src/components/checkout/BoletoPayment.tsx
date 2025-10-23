import { Barcode } from "lucide-react";

export const BoletoPayment = () => {
  return (
    <div className="space-y-4 mt-6">
      <div className="flex items-center gap-2 mb-4">
        <Barcode className="h-5 w-5 text-primary" />
        <h3 className="font-semibold">Pagamento via Boleto</h3>
      </div>

      <div className="bg-card p-6 rounded-lg border space-y-4">
        <div className="flex items-start gap-3">
          <Barcode className="h-6 w-6 text-primary mt-1" />
          <div className="flex-1">
            <h4 className="font-semibold mb-2">Como funciona?</h4>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• O boleto será gerado após confirmar o pedido</li>
              <li>• Prazo de vencimento: 3 dias úteis</li>
              <li>• Aprovação em até 2 dias úteis após o pagamento</li>
              <li>• Você receberá o boleto por email</li>
            </ul>
          </div>
        </div>

        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3">
          <p className="text-xs text-yellow-700 dark:text-yellow-500">
            ⚠️ O pedido só será processado após a confirmação do pagamento
          </p>
        </div>
      </div>
    </div>
  );
};