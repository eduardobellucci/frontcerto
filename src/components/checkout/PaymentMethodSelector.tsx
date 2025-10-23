import { CreditCard, QrCode, Barcode } from "lucide-react";

type PaymentMethod = 'credit_card' | 'pix' | 'boleto';

interface PaymentMethodSelectorProps {
  selected: PaymentMethod;
  onSelect: (method: PaymentMethod) => void;
}

export const PaymentMethodSelector = ({ selected, onSelect }: PaymentMethodSelectorProps) => {
  const methods = [
    {
      id: 'credit_card' as PaymentMethod,
      name: 'Cartão de Crédito',
      icon: CreditCard,
      description: 'Parcele em até 12x'
    },
    {
      id: 'pix' as PaymentMethod,
      name: 'PIX',
      icon: QrCode,
      description: 'Aprovação imediata'
    },
    {
      id: 'boleto' as PaymentMethod,
      name: 'Boleto',
      icon: Barcode,
      description: 'Vence em 3 dias'
    }
  ];

  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-lg">Forma de Pagamento</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {methods.map((method) => {
          const Icon = method.icon;
          const isSelected = selected === method.id;
          
          return (
            <button
              key={method.id}
              type="button"
              onClick={() => onSelect(method.id)}
              className={`
                p-4 rounded-lg border-2 transition-all text-left
                ${isSelected 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border hover:border-primary/50'
                }
              `}
            >
              <div className="flex items-start gap-3">
                <Icon className={`h-5 w-5 mt-0.5 ${isSelected ? 'text-primary' : ''}`} />
                <div className="flex-1">
                  <p className={`font-semibold text-sm ${isSelected ? 'text-primary' : ''}`}>
                    {method.name}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {method.description}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};