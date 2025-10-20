import { useState, useEffect } from "react";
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

export function AdminTransactions() {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const { toast } = useToast();

  useEffect(() => {
    fetchTransactions();
  }, [typeFilter, statusFilter]);

  const fetchTransactions = async () => {
    try {
      setIsLoading(true);
      const response = await adminService.getAllTransactions({
        type: typeFilter === 'all' ? undefined : typeFilter,
        status: statusFilter === 'all' ? undefined : statusFilter,
        limit: 50
      });

      if (response.success) {
        setTransactions(response.data.transactions);
      }
    } catch (error: any) {
      console.error('Erro ao buscar transações:', error);
      toast({
        title: "Erro",
        description: "Não foi possível carregar as transações",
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

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      sale: 'Venda',
      subscription_payment: 'Assinatura',
      withdrawal: 'Saque',
      refund: 'Estorno',
      platform_fee: 'Taxa',
      chargeback: 'Chargeback'
    };
    return labels[type] || type;
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'sale':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'withdrawal':
        return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'refund':
      case 'chargeback':
        return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      default:
        return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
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
        <div className="flex items-center justify-between flex-wrap gap-4">
          <CardTitle>Transações</CardTitle>
          <div className="flex gap-2">
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Tipos</SelectItem>
                <SelectItem value="sale">Vendas</SelectItem>
                <SelectItem value="withdrawal">Saques</SelectItem>
                <SelectItem value="refund">Estornos</SelectItem>
                <SelectItem value="chargeback">Chargebacks</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos Status</SelectItem>
                <SelectItem value="pending">Pendente</SelectItem>
                <SelectItem value="completed">Concluído</SelectItem>
                <SelectItem value="failed">Falhou</SelectItem>
                <SelectItem value="cancelled">Cancelado</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {transactions.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            Nenhuma transação encontrada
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
                    Tipo
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Descrição
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-muted-foreground">
                    Valor Bruto
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-muted-foreground">
                    Taxa
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-muted-foreground">
                    Valor Líquido
                  </th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction: any) => (
                  <tr
                    key={transaction._id}
                    className="border-b border-border hover:bg-muted/50 transition-colors"
                  >
                    <td className="py-4 px-4 text-sm">
                      {new Date(transaction.createdAt).toLocaleDateString('pt-BR')}
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="text-sm font-medium">{transaction.userId?.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {transaction.storeId?.name}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <Badge variant="outline" className={getTypeColor(transaction.type)}>
                        {getTypeLabel(transaction.type)}
                      </Badge>
                    </td>
                    <td className="py-4 px-4 text-sm max-w-xs truncate">
                      {transaction.description}
                    </td>
                    <td className="py-4 px-4 text-right font-medium">
                      {formatCurrency(transaction.grossAmount)}
                    </td>
                    <td className="py-4 px-4 text-right text-red-600">
                      {transaction.platformFeeAmount > 0 && '-'}
                      {formatCurrency(transaction.platformFeeAmount)}
                    </td>
                    <td className="py-4 px-4 text-right font-semibold">
                      {formatCurrency(transaction.netAmount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}