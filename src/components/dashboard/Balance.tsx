import { useState, useEffect } from "react";
import { DollarSign, TrendingUp, ArrowUpRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { balanceService, Balance as BalanceType, Transaction } from "@/services/balanceService";
import { WithdrawalModal } from "./WithdrawalModal";

export function Balance() {
  const [balance, setBalance] = useState<BalanceType | null>(null);
  const [stats, setStats] = useState<any>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [withdrawalModalOpen, setWithdrawalModalOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);

      const [balanceRes, statsRes, transactionsRes] = await Promise.all([
        balanceService.getBalance(),
        balanceService.getBalanceStats(),
        balanceService.getTransactions({ limit: 10, page: 1 })
      ]);

      if (balanceRes.success) setBalance(balanceRes.data);
      if (statsRes.success) setStats(statsRes.data);
      if (transactionsRes.success) setTransactions(transactionsRes.data.transactions);

    } catch (error: any) {
      console.error('Erro ao buscar dados:', error);
      toast({
        title: "Erro",
        description: "Não foi possível carregar os dados",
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

  const getTransactionTypeLabel = (type: string) => {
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

  const getTransactionColor = (type: string) => {
    if (type === 'sale') return 'text-green-600';
    if (type === 'withdrawal' || type === 'refund' || type === 'chargeback') return 'text-red-600';
    return 'text-muted-foreground';
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Meu Saldo</h1>
          <p className="text-muted-foreground">
            Gerencie seus ganhos e saques
          </p>
        </div>
        <Button 
          onClick={() => setWithdrawalModalOpen(true)}
          className="gap-2"
          disabled={!balance || balance.available < 10}
        >
          <Download className="h-4 w-4" />
          Solicitar Saque
        </Button>
      </div>

      {/* Cards de Saldo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Saldo Disponível
              </CardTitle>
              <DollarSign className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">
                {formatCurrency(balance?.available || 0)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Disponível para saque
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Saldo Pendente
              </CardTitle>
              <TrendingUp className="h-5 w-5 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {formatCurrency(balance?.pending || 0)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Aguardando liberação (30 dias)
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Saldo Total
              </CardTitle>
              <ArrowUpRight className="h-5 w-5 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {formatCurrency(balance?.total || 0)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Disponível + Pendente
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Estatísticas */}
      {stats && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Últimos 30 Dias</CardTitle>
              <CardDescription>Resumo das suas vendas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground">Vendas Brutas</p>
                  <p className="text-2xl font-bold mt-1">
                    {formatCurrency(stats.last30Days?.totalSales || 0)}
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground">Taxas</p>
                  <p className="text-2xl font-bold mt-1 text-red-600">
                    -{formatCurrency(stats.last30Days?.totalFees || 0)}
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground">Vendas Líquidas</p>
                  <p className="text-2xl font-bold mt-1 text-green-600">
                    {formatCurrency(stats.last30Days?.totalNet || 0)}
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground">Nº de Vendas</p>
                  <p className="text-2xl font-bold mt-1">
                    {stats.last30Days?.salesCount || 0}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Transações Recentes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Transações Recentes</CardTitle>
          </CardHeader>
          <CardContent>
            {transactions.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                Nenhuma transação ainda
              </p>
            ) : (
              <div className="space-y-4">
                {transactions.map((transaction) => (
                  <div
                    key={transaction._id}
                    className="flex items-center justify-between p-4 rounded-lg bg-muted/50"
                  >
                    <div className="flex-1">
                      <p className="font-medium">{transaction.description}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {getTransactionTypeLabel(transaction.type)}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {new Date(transaction.createdAt).toLocaleDateString('pt-BR')}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold text-lg ${getTransactionColor(transaction.type)}`}>
                        {transaction.netAmount >= 0 ? '+' : ''}
                        {formatCurrency(transaction.netAmount)}
                      </p>
                      {transaction.platformFeeAmount > 0 && (
                        <p className="text-xs text-muted-foreground">
                          Taxa: -{formatCurrency(transaction.platformFeeAmount)}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Modal de Saque */}
      <WithdrawalModal
        open={withdrawalModalOpen}
        onOpenChange={setWithdrawalModalOpen}
        availableBalance={balance?.available || 0}
        onSuccess={fetchData}
      />
    </div>
  );
}