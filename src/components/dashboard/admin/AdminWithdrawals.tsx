import { useState, useEffect } from "react";
import { Check, X, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { adminService } from "@/services/adminService";
import { Withdrawal } from "@/services/withdrawalService";
import { WithdrawalDetailsModal } from "./WithdrawalDetailsModal";

export function AdminWithdrawals() {
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('pending');
  const [selectedWithdrawal, setSelectedWithdrawal] = useState<Withdrawal | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchWithdrawals();
  }, [filter]);

  const fetchWithdrawals = async () => {
    try {
      setIsLoading(true);
      const response = await adminService.getAllWithdrawals({
        status: filter === 'all' ? undefined : filter,
        limit: 50
      });

      if (response.success) {
        setWithdrawals(response.data.withdrawals);
      }
    } catch (error: any) {
      console.error('Erro ao buscar saques:', error);
      toast({
        title: "Erro",
        description: "Não foi possível carregar os saques",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewDetails = (withdrawal: Withdrawal) => {
    setSelectedWithdrawal(withdrawal);
    setModalOpen(true);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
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

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      pending: 'Pendente',
      processing: 'Processando',
      completed: 'Concluído',
      failed: 'Falhou',
      cancelled: 'Cancelado'
    };
    return labels[status] || status;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Solicitações de Saque</CardTitle>
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="pending">Pendentes</SelectItem>
              <SelectItem value="processing">Processando</SelectItem>
              <SelectItem value="completed">Concluídos</SelectItem>
              <SelectItem value="failed">Falhados</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        {withdrawals.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            Nenhum saque encontrado
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Data
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Usuário
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Valor
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Banco
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-muted-foreground">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody>
                {withdrawals.map((withdrawal: any) => (
                  <tr
                    key={withdrawal._id}
                    className="border-b border-border hover:bg-muted/50 transition-colors"
                  >
                    <td className="py-4 px-4">
                      {new Date(withdrawal.requestedAt).toLocaleDateString('pt-BR')}
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-medium">{withdrawal.userId?.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {withdrawal.userId?.email}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-semibold">
                      {formatCurrency(withdrawal.netAmount)}
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-sm">{withdrawal.bankAccount?.bankName}</p>
                      <p className="text-xs text-muted-foreground">
                        {withdrawal.bankAccount?.accountNumber}-
                        {withdrawal.bankAccount?.accountDigit}
                      </p>
                    </td>
                    <td className="py-4 px-4">
                      <Badge variant="outline" className={getStatusColor(withdrawal.status)}>
                        {getStatusLabel(withdrawal.status)}
                      </Badge>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewDetails(withdrawal)}
                        className="gap-2"
                      >
                        <Eye className="h-4 w-4" />
                        Ver
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>

      {selectedWithdrawal && (
        <WithdrawalDetailsModal
          withdrawal={selectedWithdrawal}
          open={modalOpen}
          onOpenChange={setModalOpen}
          onUpdate={fetchWithdrawals}
        />
      )}
    </Card>
  );
}