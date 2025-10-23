import { useState, useEffect } from "react";
import { Check, Crown, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { subscriptionService, Plan, Subscription } from "@/services/subscriptionService";

export function Plans() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [currentSubscription, setCurrentSubscription] = useState<Subscription | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isChanging, setIsChanging] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);

      const [plansRes, subscriptionRes] = await Promise.all([
        subscriptionService.getPlans(),
        subscriptionService.getMySubscription()
      ]);

      if (plansRes.success) setPlans(plansRes.data);
      if (subscriptionRes.success) setCurrentSubscription(subscriptionRes.data);

    } catch (error: any) {
      console.error('Erro ao buscar dados:', error);
      toast({
        title: "Erro",
        description: "Não foi possível carregar os planos",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangePlan = async (planId: string) => {
    if (!currentSubscription) return;

    // Se já é o plano atual
    if (currentSubscription.plan === planId) {
      toast({
        title: "Plano atual",
        description: "Você já está neste plano",
      });
      return;
    }

    const confirmMessage = planId === 'free' 
      ? 'Tem certeza que deseja fazer downgrade para o plano Free? Você perderá alguns benefícios.'
      : `Deseja fazer upgrade para o plano ${planId.toUpperCase()}?`;

    if (!confirm(confirmMessage)) return;

    try {
      setIsChanging(true);

      const response = await subscriptionService.changePlan(planId as any);

      if (response.success) {
        toast({
          title: "Plano alterado!",
          description: response.message,
        });
        fetchData();
      }

    } catch (error: any) {
      console.error('Erro ao alterar plano:', error);
      toast({
        title: "Erro",
        description: error.response?.data?.message || "Não foi possível alterar o plano",
        variant: "destructive"
      });
    } finally {
      setIsChanging(false);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  const getPlanIcon = (planId: string) => {
    switch (planId) {
      case 'free':
        return <Zap className="h-8 w-8" />;
      case 'pro':
        return <Crown className="h-8 w-8" />;
      case 'studio':
        return <Crown className="h-8 w-8" />;
      default:
        return <Zap className="h-8 w-8" />;
    }
  };

  const getPlanColor = (planId: string) => {
    switch (planId) {
      case 'free':
        return 'from-gray-500 to-gray-600';
      case 'pro':
        return 'from-purple-500 to-purple-600';
      case 'studio':
        return 'from-yellow-500 to-yellow-600';
      default:
        return 'from-gray-500 to-gray-600';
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
        <h1 className="text-3xl font-bold">Planos e Assinaturas</h1>
        <p className="text-muted-foreground">
          Escolha o plano ideal para o seu negócio
        </p>
      </div>

      {/* Plano Atual */}
      {currentSubscription && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Plano Atual</p>
                  <p className="text-2xl font-bold capitalize">{currentSubscription.plan}</p>
                </div>
                <Badge variant="outline" className="text-primary border-primary">
                  {currentSubscription.platformFeePercentage}% de taxa
                </Badge>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Grid de Planos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan, index) => {
          const isCurrentPlan = currentSubscription?.plan === plan.id;
          const isUpgrade = currentSubscription && 
            ['free', 'pro', 'studio'].indexOf(plan.id) > 
            ['free', 'pro', 'studio'].indexOf(currentSubscription.plan);

          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={`relative overflow-hidden ${
                isCurrentPlan ? 'border-primary shadow-lg' : ''
              }`}>
                {/* Badge de destaque */}
                {plan.id === 'pro' && (
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary">Mais Popular</Badge>
                  </div>
                )}

                {/* Header com ícone e gradiente */}
                <div className={`bg-gradient-to-br ${getPlanColor(plan.id)} p-6 text-white`}>
                  <div className="flex items-center gap-3 mb-4">
                    {getPlanIcon(plan.id)}
                    <div>
                      <h3 className="text-2xl font-bold capitalize">{plan.name}</h3>
                      {isCurrentPlan && (
                        <Badge variant="secondary" className="mt-1">
                          Plano Atual
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div>
                    <span className="text-4xl font-bold">
                      {plan.price === 0 ? 'Grátis' : formatCurrency(plan.price)}
                    </span>
                    {plan.price > 0 && (
                      <span className="text-white/80 ml-2">/mês</span>
                    )}
                  </div>
                  <p className="text-white/90 mt-2 text-sm">
                    Taxa de {plan.platformFee}% por venda
                  </p>
                </div>

                <CardContent className="p-6 space-y-6">
                  {/* Recursos */}
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium">Produtos</p>
                        <p className="text-sm text-muted-foreground">
                          {plan.limits.maxProducts === -1 
                            ? 'Ilimitados' 
                            : `Até ${plan.limits.maxProducts}`}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium">Checkout Próprio</p>
                        <p className="text-sm text-muted-foreground">
                          Pagamentos via Mercado Pago
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium">Página Personalizada</p>
                        <p className="text-sm text-muted-foreground">
                          Catálogo online profissional
                        </p>
                      </div>
                    </div>

                    {plan.limits.analytics && (
                      <div className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-medium">Analytics Avançado</p>
                          <p className="text-sm text-muted-foreground">
                            Relatórios detalhados de vendas
                          </p>
                        </div>
                      </div>
                    )}

                    {plan.limits.customDomain && (
                      <div className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-medium">Domínio Personalizado</p>
                          <p className="text-sm text-muted-foreground">
                            Use seu próprio domínio
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium">Suporte</p>
                        <p className="text-sm text-muted-foreground">
                          {plan.id === 'studio' ? 'Prioritário' : 'Email'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Botão de ação */}
                  <Button
                    onClick={() => handleChangePlan(plan.id)}
                    disabled={isCurrentPlan || isChanging}
                    variant={isUpgrade ? 'default' : 'outline'}
                    className="w-full"
                    size="lg"
                  >
                    {isCurrentPlan 
                      ? 'Plano Atual' 
                      : isUpgrade 
                        ? 'Fazer Upgrade' 
                        : 'Selecionar Plano'}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Informações adicionais */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Dúvidas Frequentes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="font-medium">Posso mudar de plano a qualquer momento?</p>
              <p className="text-sm text-muted-foreground">
                Sim! Você pode fazer upgrade ou downgrade quando quiser. As taxas se aplicam imediatamente após a mudança.
              </p>
            </div>
            <div>
             <p className="font-medium">Como funcionam as taxas?</p>
                <p className="text-sm text-muted-foreground">
                    As taxas são cobradas sobre cada venda e vão para a plataforma. 
                    Por exemplo, no plano Free (10%), uma venda de R$ 100,00 resulta em R$ 90,00 no seu saldo.
                     O pagamento é processado pela plataforma LinkStyle.
                </p>
            </div>
            <div>
              <p className="font-medium">Quando posso sacar meu saldo?</p>
              <p className="text-sm text-muted-foreground">
                O saldo fica pendente por 30 dias (período de chargeback). Após esse período, você pode solicitar 
                saques a qualquer momento, com valor mínimo de R$ 10,00.
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}