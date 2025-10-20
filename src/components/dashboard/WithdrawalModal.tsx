import { useState, useEffect } from "react";
import { X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { balanceService, BankAccount } from "@/services/balanceService";
import { withdrawalService } from "@/services/withdrawalService";

interface WithdrawalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  availableBalance: number;
  onSuccess: () => void;
}

const BANKS = [
  { code: '001', name: 'Banco do Brasil' },
  { code: '033', name: 'Santander' },
  { code: '104', name: 'Caixa Econômica' },
  { code: '237', name: 'Bradesco' },
  { code: '341', name: 'Itaú' },
  { code: '260', name: 'Nubank' },
  { code: '077', name: 'Inter' },
  { code: '290', name: 'Pagseguro' },
  { code: '323', name: 'Mercado Pago' },
];

export function WithdrawalModal({ open, onOpenChange, availableBalance, onSuccess }: WithdrawalModalProps) {
  const [amount, setAmount] = useState('');
  const [useDefaultAccount, setUseDefaultAccount] = useState(true);
  const [defaultAccount, setDefaultAccount] = useState<BankAccount | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const [bankAccount, setBankAccount] = useState<BankAccount>({
    bankCode: '',
    bankName: '',
    accountType: 'checking',
    accountNumber: '',
    accountDigit: '',
    agencyNumber: '',
    agencyDigit: '',
    holderName: '',
    holderDocument: ''
  });

  useEffect(() => {
    if (open) {
      fetchBankAccount();
    }
  }, [open]);

  const fetchBankAccount = async () => {
    try {
      const response = await balanceService.getBankAccount();
      if (response.success && response.data) {
        setDefaultAccount(response.data);
      }
    } catch (error) {
      console.error('Erro ao buscar conta bancária:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const withdrawalAmount = parseFloat(amount);

    if (withdrawalAmount < 10) {
      toast({
        title: "Valor mínimo",
        description: "O valor mínimo para saque é R$ 10,00",
        variant: "destructive"
      });
      return;
    }

    if (withdrawalAmount > availableBalance) {
      toast({
        title: "Saldo insuficiente",
        description: "Você não tem saldo disponível para este valor",
        variant: "destructive"
      });
      return;
    }

    try {
      setIsLoading(true);

      await withdrawalService.requestWithdrawal({
        amount: withdrawalAmount,
        bankAccount: useDefaultAccount ? undefined : bankAccount
      });

      toast({
        title: "Saque solicitado!",
        description: "Seu saque será processado em até 2 dias úteis.",
      });

      onSuccess();
      onOpenChange(false);
      setAmount('');

    } catch (error: any) {
      console.error('Erro ao solicitar saque:', error);
      toast({
        title: "Erro",
        description: error.response?.data?.message || "Não foi possível solicitar o saque",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Solicitar Saque</DialogTitle>
        </DialogHeader>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          {/* Saldo Disponível */}
          <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
            <p className="text-sm text-muted-foreground">Saldo Disponível</p>
            <p className="text-2xl font-bold text-primary">
              {formatCurrency(availableBalance)}
            </p>
          </div>

          {/* Valor do Saque */}
          <div className="space-y-2">
            <Label htmlFor="amount">Valor do Saque</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              min="10"
              max={availableBalance}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0,00"
              required
            />
            <p className="text-xs text-muted-foreground">
              Valor mínimo: R$ 10,00
            </p>
          </div>

          {/* Conta Bancária */}
          {defaultAccount ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Conta Bancária</Label>
                <Button
                  type="button"
                  variant="link"
                  size="sm"
                  onClick={() => setUseDefaultAccount(!useDefaultAccount)}
                >
                  {useDefaultAccount ? 'Usar outra conta' : 'Usar conta padrão'}
                </Button>
              </div>

              {useDefaultAccount ? (
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="font-medium">{defaultAccount.bankName}</p>
                  <p className="text-sm text-muted-foreground">
                    Ag: {defaultAccount.agencyNumber}
                    {defaultAccount.agencyDigit && `-${defaultAccount.agencyDigit}`} | 
                    Conta: {defaultAccount.accountNumber}-{defaultAccount.accountDigit}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {defaultAccount.holderName}
                  </p>
                </div>
              ) : (
                <BankAccountForm 
                  bankAccount={bankAccount} 
                  setBankAccount={setBankAccount}
                  banks={BANKS}
                />
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <Label>Dados Bancários</Label>
              <BankAccountForm 
                bankAccount={bankAccount} 
                setBankAccount={setBankAccount}
                banks={BANKS}
              />
            </div>
          )}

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
            <Button 
              type="submit" 
              className="flex-1"
              disabled={isLoading || !amount || parseFloat(amount) < 10}
            >
              {isLoading ? 'Processando...' : 'Solicitar Saque'}
            </Button>
          </div>
        </motion.form>
      </DialogContent>
    </Dialog>
  );
}

// Componente auxiliar para formulário de conta bancária
function BankAccountForm({ 
  bankAccount, 
  setBankAccount,
  banks
}: { 
  bankAccount: BankAccount; 
  setBankAccount: (account: BankAccount) => void;
  banks: { code: string; name: string }[];
}) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="col-span-2 space-y-2">
        <Label>Banco</Label>
        <Select
          value={bankAccount.bankCode}
          onValueChange={(value) => {
            const bank = banks.find(b => b.code === value);
            setBankAccount({ 
              ...bankAccount, 
              bankCode: value,
              bankName: bank?.name || ''
            });
          }}
        >
          <SelectTrigger>
            <SelectValue placeholder="Selecione o banco" />
          </SelectTrigger>
          <SelectContent>
            {banks.map((bank) => (
              <SelectItem key={bank.code} value={bank.code}>
                {bank.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Tipo de Conta</Label>
        <Select
          value={bankAccount.accountType}
          onValueChange={(value: 'checking' | 'savings') => 
            setBankAccount({ ...bankAccount, accountType: value })
          }
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="checking">Conta Corrente</SelectItem>
            <SelectItem value="savings">Poupança</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Agência</Label>
        <Input
          value={bankAccount.agencyNumber}
          onChange={(e) => setBankAccount({ ...bankAccount, agencyNumber: e.target.value })}
          placeholder="1234"
          required
        />
      </div>

      <div className="space-y-2">
        <Label>Conta</Label>
        <Input
          value={bankAccount.accountNumber}
          onChange={(e) => setBankAccount({ ...bankAccount, accountNumber: e.target.value })}
          placeholder="12345"
          required
        />
      </div>

      <div className="space-y-2">
        <Label>Dígito</Label>
        <Input
          value={bankAccount.accountDigit}
          onChange={(e) => setBankAccount({ ...bankAccount, accountDigit: e.target.value })}
          placeholder="6"
          maxLength={1}
          required
        />
      </div>

      <div className="col-span-2 space-y-2">
        <Label>Nome do Titular</Label>
        <Input
          value={bankAccount.holderName}
          onChange={(e) => setBankAccount({ ...bankAccount, holderName: e.target.value })}
          placeholder="Nome completo"
          required
        />
      </div>

      <div className="col-span-2 space-y-2">
        <Label>CPF/CNPJ do Titular</Label>
        <Input
          value={bankAccount.holderDocument}
          onChange={(e) => setBankAccount({ ...bankAccount, holderDocument: e.target.value })}
          placeholder="000.000.000-00"
          required
        />
      </div>
    </div>
  );
}