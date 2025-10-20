import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { orderService } from "@/services/orderService";
import { api } from "@/lib/api";

const Checkout = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [order, setOrder] = useState<any>(null);
  const [store, setStore] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'credit_card' | 'boleto'>('pix');
  const [payment, setPayment] = useState<any>(null);

  useEffect(() => {
    if (orderId) {
      fetchCheckout();
    }
  }, [orderId]);

  const fetchCheckout = async () => {
    try {
      setIsLoading(true);

      const response = await api.post('/checkout/create', { orderId });

      if (response.data.success) {
        setOrder(response.data.data.order);
        setStore(response.data.data.store);
      }

    } catch (error: any) {
      console.error('Erro ao buscar checkout:', error);
      toast({
        title: "Erro",
        description: "Não foi possível carregar o checkout",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handlePayment = async () => {
    try {
      setIsProcessing(true);

      const response = await api.post('/checkout/process', {
        orderId: order._id,
        paymentMethod
      });

      if (response.data.success) {
        setPayment(response.data.data);

        toast({
          title: "Pagamento criado!",
          description: "Siga as instruções para concluir o pagamento",
        });
      }

    } catch (error: any) {
      console.error('Erro ao processar pagamento:', error);
      toast({
        title: "Erro",
        description: error.response?.data?.message || "Não foi possível processar o pagamento",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!order || !store) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h1 className="text-2xl font-bold mb-4">Pedido não encontrado</h1>
        <Button onClick={() => navigate('/')}>
          Voltar para Home
        </Button>
      </div>
    );
  }

  // Se já tem pagamento aprovado, mostrar sucesso
  if (payment?.status === 'approved') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full"
        >
          <Card className="border-green-500/20 bg-green-500/5">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="h-8 w-8 text-green-600" />
              </div>
              <h1 className="text-2xl font-bold mb-2">Pagamento Aprovado!</h1>
              <p className="text-muted-foreground mb-6">
                Seu pedido #{order.orderNumber} foi confirmado
              </p>
              <Button
                onClick={() => navigate(`/${store.slug}`)}
                className="w-full"
              >
                Voltar para a Loja
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  // Se tem pagamento pendente (PIX ou Boleto)
  if (payment && ['pix', 'boleto'].includes(paymentMethod)) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="container mx-auto max-w-2xl py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Finalize seu Pagamento</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* PIX */}
                {paymentMethod === 'pix' && payment.pixQrCode && (
                  <div className="text-center space-y-4">
                    <p className="text-lg font-semibold">Pague com PIX</p>
                    <div className="bg-white p-4 rounded-lg inline-block">
                      <img
                        src={`data:image/png;base64,${payment.pixQrCodeBase64}`}
                        alt="QR Code PIX"
                        className="w-64 h-64"
                      />
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">
                        Ou copie o código PIX:
                      </p>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={payment.pixQrCode}
                          readOnly
                          className="flex-1 px-3 py-2 text-sm border rounded-lg bg-muted"
                        />
                        <Button
                          onClick={() => {
                            navigator.clipboard.writeText(payment.pixQrCode);
                            toast({
                              title: "Copiado!",
                              description: "Código PIX copiado para a área de transferência",
                            });
                          }}
                        >
                          Copiar
                        </Button>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      O pagamento será confirmado automaticamente
                    </p>
                  </div>
                )}

                {/* Boleto */}
                {paymentMethod === 'boleto' && payment.boletoUrl && (
                  <div className="text-center space-y-4">
                    <p className="text-lg font-semibold">Boleto Gerado</p>
                    <Button
                      onClick={() => window.open(payment.boletoUrl, '_blank')}
                      size="lg"
                      className="w-full"
                    >
                      Ver Boleto
                    </Button>
                    {payment.boletoBarcode && (
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">
                          Código de barras:
                        </p>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={payment.boletoBarcode}
                            readOnly
                            className="flex-1 px-3 py-2 text-sm border rounded-lg bg-muted font-mono"
                          />
                          <Button
                            onClick={() => {
                              navigator.clipboard.writeText(payment.boletoBarcode);
                              toast({
                                title: "Copiado!",
                                description: "Código copiado para a área de transferência",
                              });
                            }}
                          >
                            Copiar
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <Button
                  variant="outline"
                  onClick={() => navigate(`/${store.slug}`)}
                  className="w-full"
                >
                  Voltar para a Loja
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  }

  // Tela de seleção de pagamento
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border">
        <div className="container mx-auto px-4 py-4 max-w-6xl">
          <button
            onClick={() => navigate(`/${store.slug}`)}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar para a loja</span>
          </button>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Resumo do Pedido */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Resumo do Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Produtos */}
                <div className="space-y-3">
                  {order.items.map((item: any, index: number) => (
                    <div key={index} className="flex gap-3">
                      <img
                        src={item.productImage}
                        alt={item.productName}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <p className="font-medium">{item.productName}</p>
                        <p className="text-sm text-muted-foreground">
                          {item.size && `Tamanho: ${item.size} • `}
                          Qtd: {item.quantity}
                        </p>
                      </div>
                      <p className="font-semibold">
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="pt-4 border-t border-border">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold">Total</span>
                    <span className="text-2xl font-bold text-primary">
                      {formatCurrency(order.total)}
                    </span>
                  </div>
                </div>

                {/* Endereço */}
                <div className="pt-4 border-t border-border">
                  <p className="font-medium mb-2">Entregar em:</p>
                  <div className="p-3 rounded-lg bg-muted/50 text-sm">
                    <p>{order.customer.address.street}, {order.customer.address.number}</p>
                    {order.customer.address.complement && (
                      <p>{order.customer.address.complement}</p>
                    )}
                    <p>
                      {order.customer.address.neighborhood} - {order.customer.address.city}/
                      {order.customer.address.state}
                    </p>
                    <p>CEP: {order.customer.address.zipCode}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Forma de Pagamento */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Forma de Pagamento</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <RadioGroup value={paymentMethod} onValueChange={(value: any) => setPaymentMethod(value)}>
                  <div className="space-y-3">
                    {/* PIX */}
                    <div className="flex items-center space-x-3 p-4 rounded-lg border border-border hover:border-primary transition-colors cursor-pointer">
                      <RadioGroupItem value="pix" id="pix" />
                      <Label htmlFor="pix" className="flex-1 cursor-pointer">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">PIX</p>
                            <p className="text-sm text-muted-foreground">
                              Aprovação instantânea
                            </p>
                          </div>
                          <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/20">
                            Recomendado
                          </Badge>
                        </div>
                      </Label>
                    </div>

                    {/* Cartão de Crédito */}
                    <div className="flex items-center space-x-3 p-4 rounded-lg border border-border hover:border-primary transition-colors cursor-pointer">
                      <RadioGroupItem value="credit_card" id="credit_card" />
                      <Label htmlFor="credit_card" className="flex-1 cursor-pointer">
                        <div>
                          <p className="font-medium">Cartão de Crédito</p>
                          <p className="text-sm text-muted-foreground">
                            Parcelamento em até 12x
                          </p>
                        </div>
                      </Label>
                    </div>

                    {/* Boleto */}
                    <div className="flex items-center space-x-3 p-4 rounded-lg border border-border hover:border-primary transition-colors cursor-pointer">
                      <RadioGroupItem value="boleto" id="boleto" />
                      <Label htmlFor="boleto" className="flex-1 cursor-pointer">
                        <div>
                          <p className="font-medium">Boleto Bancário</p>
                          <p className="text-sm text-muted-foreground">
                            Confirmação em até 2 dias úteis
                          </p>
                        </div>
                      </Label>
                    </div>
                  </div>
                </RadioGroup>

                {/* Botão de Pagamento */}
                <Button
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className="w-full"
                  size="lg"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      Processando...
                    </>
                  ) : (
                    <>
                      Pagar {formatCurrency(order.total)}
                    </>
                  )}
                </Button>

                {/* Informações de Segurança */}
                <div className="pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground text-center">
                    🔒 Pagamento 100% seguro via Mercado Pago
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;