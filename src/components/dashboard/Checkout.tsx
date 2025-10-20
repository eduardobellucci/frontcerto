import { useState, useEffect } from "react";
import { CreditCard, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { paymentService } from "@/services/paymentService";

export function Checkout() {
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [connectionData, setConnectionData] = useState<any>(null);
  const { toast } = useToast();

  useEffect(() => {
    checkConnection();
  }, []);

  const checkConnection = async () => {
    try {
      setIsLoading(true);
      const response = await paymentService.getConnectionStatus();
      
      if (response.success) {
        setIsConnected(response.data.isConnected);
        setConnectionData(response.data);
      }
    } catch (error: any) {
      console.error('Erro ao verificar conexão:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleConnect = async () => {
    try {
      const response = await paymentService.initiateConnection();
      
      if (response.success && response.data.authUrl) {
        // Redireciona para o Mercado Pago
        window.location.href = response.data.authUrl;
      }
    } catch (error: any) {
      console.error('Erro ao conectar:', error);
      toast({
        title: "Erro",
        description: "Não foi possível iniciar a conexão com o Mercado Pago",
        variant: "destructive"
      });
    }
  };

  const handleDisconnect = async () => {
    if (!confirm('Tem certeza que deseja desconectar o Mercado Pago?')) {
      return;
    }

    try {
      await paymentService.disconnect();
      
      toast({
        title: "Desconectado",
        description: "A conta do Mercado Pago foi desvinculada.",
      });

      setIsConnected(false);
      setConnectionData(null);
    } catch (error: any) {
      console.error('Erro ao desconectar:', error);
      toast({
        title: "Erro",
        description: "Não foi possível desconectar",
        variant: "destructive"
      });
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
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Checkout</h1>
        <p className="text-muted-foreground">
          Configure suas opções de pagamento
        </p>
      </div>

      <div className="max-w-2xl">
        {!isConnected ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="overflow-hidden">
              <div className="bg-gradient-primary p-6">
                <CreditCard className="h-12 w-12 text-white mb-4" />
                <h2 className="text-2xl font-bold text-white mb-2">
                  Configurar Pagamentos
                </h2>
                <p className="text-white/90">
                  Conecte sua conta do Mercado Pago para começar a receber pagamentos
                  automaticamente.
                </p>
              </div>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Pagamentos Automáticos</p>
                      <p className="text-sm text-muted-foreground">
                        Receba pagamentos via Pix, cartão e boleto
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Segurança Garantida</p>
                      <p className="text-sm text-muted-foreground">
                        Todas as transações são protegidas pelo Mercado Pago
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Sem Complicação</p>
                      <p className="text-sm text-muted-foreground">
                        Configure uma vez e receba automaticamente
                      </p>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleConnect}
                  size="lg"
                  className="w-full gap-2"
                >
                  <CreditCard className="h-5 w-5" />
                  Conectar com Mercado Pago
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">
                        ✅ Conectado com Mercado Pago
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        Sua conta está ativa e pronta para receber pagamentos
                      </p>
                      <div className="space-y-1 text-sm">
                        <p>
                          <span className="text-muted-foreground">ID do usuário:</span>{" "}
                          <span className="font-medium">{connectionData.userId}</span>
                        </p>
                        <p>
                          <span className="text-muted-foreground">Status:</span>{" "}
                          <span className="font-medium text-green-600">Ativa</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Formas de Pagamento Ativas</CardTitle>
                <CardDescription>
                  Seus clientes podem pagar usando qualquer uma dessas opções
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <CreditCard className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Pix</p>
                      <p className="text-sm text-muted-foreground">
                        Aprovação instantânea
                      </p>
                    </div>
                  </div>
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <CreditCard className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Cartão de Crédito</p>
                      <p className="text-sm text-muted-foreground">
                        Até 12x sem juros
                      </p>
                    </div>
                  </div>
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <CreditCard className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Boleto Bancário</p>
                      <p className="text-sm text-muted-foreground">
                        Confirmação em até 2 dias
                      </p>
                    </div>
                  </div>
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Button
              variant="outline"
              onClick={handleDisconnect}
              className="w-full gap-2 text-destructive hover:bg-destructive/10"
            >
              <XCircle className="h-4 w-4" />
              Desconectar Conta
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}