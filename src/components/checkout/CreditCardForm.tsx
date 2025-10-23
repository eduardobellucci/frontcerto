import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CreditCard } from "lucide-react";

interface CreditCardFormProps {
  onCardDataChange: (data: any) => void;
}

export const CreditCardForm = ({ onCardDataChange }: CreditCardFormProps) => {
  const installmentOptions = [
    { value: '1', label: '1x sem juros' },
    { value: '2', label: '2x sem juros' },
    { value: '3', label: '3x sem juros' },
    { value: '4', label: '4x sem juros' },
    { value: '5', label: '5x sem juros' },
    { value: '6', label: '6x sem juros' },
    { value: '7', label: '7x com juros' },
    { value: '8', label: '8x com juros' },
    { value: '9', label: '9x com juros' },
    { value: '10', label: '10x com juros' },
    { value: '11', label: '11x com juros' },
    { value: '12', label: '12x com juros' },
  ];

  return (
    <div className="space-y-4 mt-6">
      <div className="flex items-center gap-2 mb-4">
        <CreditCard className="h-5 w-5 text-primary" />
        <h3 className="font-semibold">Dados do Cartão</h3>
      </div>

      <div>
        <Label htmlFor="cardNumber">Número do Cartão</Label>
        <Input
          id="cardNumber"
          placeholder="0000 0000 0000 0000"
          maxLength={19}
          onChange={(e) => {
            // Formatar número do cartão
            let value = e.target.value.replace(/\s/g, '');
            value = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = value;
            onCardDataChange({ cardNumber: value.replace(/\s/g, '') });
          }}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="cardExpiry">Validade</Label>
          <Input
            id="cardExpiry"
            placeholder="MM/AA"
            maxLength={5}
            onChange={(e) => {
              let value = e.target.value.replace(/\D/g, '');
              if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
              }
              e.target.value = value;
              onCardDataChange({ cardExpiry: value });
            }}
          />
        </div>

        <div>
          <Label htmlFor="cardCvv">CVV</Label>
          <Input
            id="cardCvv"
            placeholder="123"
            maxLength={4}
            type="password"
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, '');
              e.target.value = value;
              onCardDataChange({ cardCvv: value });
            }}
          />
        </div>
      </div>

      <div>
        <Label htmlFor="cardName">Nome no Cartão</Label>
        <Input
          id="cardName"
          placeholder="NOME COMO ESTÁ NO CARTÃO"
          style={{ textTransform: 'uppercase' }}
          onChange={(e) => {
            e.target.value = e.target.value.toUpperCase();
            onCardDataChange({ cardName: e.target.value });
          }}
        />
      </div>

      <div>
        <Label htmlFor="installments">Parcelas</Label>
        <Select 
          defaultValue="1"
          onValueChange={(value) => onCardDataChange({ installments: value })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {installmentOptions.map(option => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};