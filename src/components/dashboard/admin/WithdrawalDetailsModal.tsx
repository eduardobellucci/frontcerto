import { useState } from "react";
import { Check, X, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { adminService } from "@/services/adminService";
import { Withdrawal } from "@/services/withdrawalService";

interface WithdrawalDetailsModalProps {
  withdrawal: Withdrawal;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdate: () => void;
}

export function WithdrawalDetailsModal({
  withdrawal,
  open,
  onOpenChange,
  onUpdate
}: WithdrawalDetailsModalProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [adminNotes, setAdminNotes] = useState('');
  const [transferId, setTransferId] = useState('');
  const { toast } = useToast();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  const handleApprove = async () => {
    try {
      setIsProcessing(true);
      
      await adminService.approveWithdrawal(withdrawal._id, adminNotes || undefined);
      
      toast({
        title: "Saque aprovado",
        description: "O saque foi movido para processamento",
      });

      onUpdate();
      onOpenChange(false);
    } catch (error: any) {
      console.error('Erro ao aprovar saque:', error);
      toast({
        title: "Erro",
        description: error.response?.data?.message || "Não foi possível aprovar o saque",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleComplete = async () => {
    if (!transferId) {
      toast({
        title: "ID da transferência obrigatório",
        description: "Informe o ID da transferência bancária",
        variant: "destructive"
      });
      return;
    }

    try {
      setIsProcessing(true);
      
      await adminService.completeWithdrawal(
        withdrawal._id,
        transferId,
        adminNotes || undefined
      );
      
      toast({
        title: "Saque concluído",
        description: "O saque foi marcado como concluído",
      });

      onUpdate();
      onOpenChange(false);
    } catch (error: any) {
      console.error('Erro ao completar saque:', error);
      toast({
        title: "Erro",
        description: error.response?.data?.message || "Não foi possível completar o saque",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReject = async () => {
    if (!adminNotes) {
      toast({
        title: "Motivo obrigatório",
        description: "Informe o motivo da rejeição",
        variant: "destructive"
      });
      return;
    }

    if (!confirm('Tem certeza que deseja rejeitar este saque?')) {
      return;
    }

    try {
      setIsProcessing(true);
      
      await adminService.rejectWithdrawal(withdrawal._id, adminNotes);
      
      toast({
        title: "Saque rejeitado",
        description: "O saque foi rejeitado e o saldo devolvido ao usuário",
      });

      onUpdate();
      onOpenChange(false);
    } catch (error: any) {
      console.error('Erro ao rejeitar saque:', error);
      toast({
        title: "Erro",
        description: error.response?.data?.message || "Não foi possível rejeitar o saque",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'processing':
        return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'completed':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'failed':
        return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'cancelled':
        return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
      default:
        return '';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Detalhes do Saque</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Status */}
          <div>
            <Label>Status</Label>
            <Badge variant="outline" className={`${getStatusColor(withdrawal.status)} mt-2`}>
              {withdrawal.status}
            </Badge>
          </div>

          {/* Valores */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label>Valor Solicitado</Label>
              <p className="text-lg font-semibold mt-1">
                {formatCurrency(withdrawal.amount)}
              </p>
            </div>
            <div>
              <Label>Taxa</Label>
              <p className="text-lg font-semibold mt-1 text-red-600">
                -{formatCurrency(withdrawal.fee)}
              </p>
            </div>
            <div>
              <Label>Valor Líquido</Label>
              <p className="text-lg font-semibold mt-1 text-green-600">
                {formatCurrency(withdrawal.netAmount)}
              </p>
            </div>
          </div>

          {/* Dados Bancários */}
          <div>
            <Label>Dados Bancários</Label>
            <div className="mt-2 p-4 rounded-lg bg-muted/50 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-xs text-muted-foreground">Banco</p>
                  <p className="font-medium">{withdrawal.bankAccount.bankName}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Tipo</p>
                  <p className="font-medium">
                    {withdrawal.bankAccount.accountType === 'checking' 
                      ? 'Conta Corrente' 
                      : 'Poupança'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Agência</p>
                  <p className="font-medium">
                    {withdrawal.bankAccount.agencyNumber}
                    {withdrawal.bankAccount.agencyDigit && 
                      `-${withdrawal.bankAccount.agencyDigit}`}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Conta</p>
                  <p className="font-medium">
                    {withdrawal.bankAccount.accountNumber}-
                    {withdrawal.bankAccount.accountDigit}
                  </p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-muted-foreground">Titular</p>
                  <p className="font-medium">{withdrawal.bankAccount.holderName}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-muted-foreground">CPF/CNPJ</p>
                  <p className="font-medium">{withdrawal.bankAccount.holderDocument}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Datas */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label>Solicitado em</Label>
              <p className="text-sm mt-1">
                {new Date(withdrawal.requestedAt).toLocaleString('pt-BR')}
              </p>
            </div>
            {withdrawal.processedAt && (
              <div>
                <Label>Processado em</Label>
                <p className="text-sm mt-1">
                  {new Date(withdrawal.processedAt).toLocaleString('pt-BR')}
                </p>
              </div>
            )}
            {withdrawal.completedAt && (
              <div>
                <Label>Concluído em</Label>
                <p className="text-sm mt-1">
                  {new Date(withdrawal.completedAt).toLocaleString('pt-BR')}
                </p>
              </div>
            )}
          </div>

          {/* Observações do usuário */}
          {withdrawal.notes && (
            <div>
              <Label>Observações do Usuário</Label>
              <p className="text-sm mt-1 p-3 rounded-lg bg-muted/50">
                {withdrawal.notes}
              </p>
            </div>
          )}

          {/* Observações do admin */}
          {withdrawal.adminNotes && (
            <div>
              <Label>Observações do Admin</Label>
              <p className="text-sm mt-1 p-3 rounded-lg bg-muted/50">
                {withdrawal.adminNotes}
              </p>
            </div>
          )}

          {/* Ações (apenas se pendente ou processando) */}
          {(withdrawal.status === 'pending' || withdrawal.status === 'processing') && (
            <>
              {/* Campo para ID da transferência (apenas se processando) */}
              {withdrawal.status === 'processing' && (
                <div className="space-y-2">
                  <Label htmlFor="transferId">ID da Transferência</Label>
                  <Input
                    id="transferId"
                    value={transferId}
                    onChange={(e) => setTransferId(e.target.value)}
                    placeholder="Ex: TRF123456789"
                  />
                </div>
              )}

              {/* Notas do admin */}
              <div className="space-y-2">
                <Label htmlFor="adminNotes">
                  Observações do Admin {withdrawal.status === 'pending' && '(opcional)'}
                </Label>
                <Textarea
                  id="adminNotes"
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="Adicione observações sobre este saque..."
                  rows={3}
                />
              </div>

              {/* Botões de ação */}
              <div className="flex gap-3">
                {withdrawal.status === 'pending' && (
                  <>
                    <Button
                      onClick={handleApprove}
                      disabled={isProcessing}
                      className="flex-1 gap-2"
                    >
                      {isProcessing ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Check className="h-4 w-4" />
                      )}
                      Aprovar
                    </Button>
                    <Button
                      onClick={handleReject}
                      disabled={isProcessing}
                      variant="destructive"
                      className="flex-1 gap-2"
                    >
                      {isProcessing ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <X className="h-4 w-4" />
                      )}
                      Rejeitar
                    </Button>
                  </>
                )}

                {withdrawal.status === 'processing' && (
                  <>
                    <Button
                      onClick={handleComplete}
                      disabled={isProcessing || !transferId}
                      className="flex-1 gap-2"
                    >
                      {isProcessing ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Check className="h-4 w-4" />
                      )}
                      Concluir
                    </Button>
                    <Button
                      onClick={handleReject}
                      disabled={isProcessing}
                      variant="destructive"
                      className="flex-1 gap-2"
                    >
                      {isProcessing ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <X className="h-4 w-4" />
                      )}
                      Rejeitar
                    </Button>
                  </>
                )}
              </div>
            </>
          )}

          {/* Botão fechar */}
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="w-full"
          >
            Fechar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}