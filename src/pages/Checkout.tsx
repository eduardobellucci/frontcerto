import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Tag } from "lucide-react";
import { CheckoutSummary } from "@/components/checkout/CheckoutSummary";
import { PaymentMethodSelector } from "@/components/checkout/PaymentMethodSelector";
import { CreditCardForm } from "@/components/checkout/CreditCardForm";
import { PixPayment } from "@/components/checkout/PixPayment";
import { BoletoPayment } from "@/components/checkout/BoletoPayment";

interface Product {
  _id: string;
  name: string;
  price: number;
  imageUrl: string;
  storeId: {
    name: string;
    slug: string;
  };
}

type PaymentMethod = 'credit_card' | 'pix' | 'boleto';

const Checkout = () => {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('credit_card');
  const [cardData, setCardData] = useState<any>({});
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    document: '',
    zipCode: '',
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    state: ''
  });

  useEffect(() => {
    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  const fetchProduct = async () => {
    try {
      setIsLoading(true);
      const response = await api.get(`/products/public/${productId}`);
      
      if (response.data.success) {
        setProduct(response.data.data);
      }
    } catch (error: any) {
      console.error('❌ Erro ao buscar produto:', error);
      toast({
        title: "Erro",
        description: "Produto não encontrado",
        variant: "destructive"
      });
      navigate(-1);
    } finally {
      setIsLoading(false);
    }
  };

  const handleApplyCoupon = () => {
    // Simulação de cupom - você pode implementar validação real no backend
    if (couponCode.toUpperCase() === 'DESC10') {
      setDiscount(10);
      toast({
        title: "Cupom aplicado!",
        description: "Você ganhou 10% de desconto",
      });
    } else {
      toast({
        title: "Cupom inválido",
        description: "Este cupom não existe ou expirou",
        variant: "destructive"
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      console.log('🛍️ Iniciando processo de compra...');

      // Validar dados do cartão se for cartão de crédito
      if (paymentMethod === 'credit_card') {
        if (!cardData.cardNumber || !cardData.cardExpiry || !cardData.cardCvv || !cardData.cardName) {
          toast({
            title: "Dados do cartão incompletos",
            description: "Preencha todos os dados do cartão",
            variant: "destructive"
          });
          setIsProcessing(false);
          return;
        }
      }

      // PASSO 1: Criar o pedido
      console.log('📝 Criando pedido...');
      const orderResponse = await api.post('/orders', {
        productId: productId,
        customer: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          document: formData.document
        },
        shipping: {
          zipCode: formData.zipCode,
          street: formData.street,
          number: formData.number,
          complement: formData.complement,
          neighborhood: formData.neighborhood,
          city: formData.city,
          state: formData.state
        }
      });

      if (!orderResponse.data.success) {
        throw new Error(orderResponse.data.message || 'Erro ao criar pedido');
      }

      const order = orderResponse.data.data;
      console.log('✅ Pedido criado:', order._id);

      // PASSO 2: Criar checkout
      console.log('💳 Criando checkout...');
      const checkoutResponse = await api.post('/checkout/create', {
        orderId: order._id
      });

      if (!checkoutResponse.data.success) {
        throw new Error(checkoutResponse.data.message || 'Erro ao criar checkout');
      }

      console.log('✅ Checkout criado!');

      // PASSO 3: Processar pagamento
      console.log('💰 Processando pagamento...');
      const paymentResponse = await api.post('/checkout/process', {
        orderId: order._id,
        paymentMethod: paymentMethod,
        installments: cardData.installments || 1,
        cardData: paymentMethod === 'credit_card' ? cardData : undefined
      });

      if (!paymentResponse.data.success) {
        throw new Error(paymentResponse.data.message || 'Erro ao processar pagamento');
      }

      console.log('✅ Pagamento processado!');

      // PASSO 4: Redirecionar conforme método de pagamento
      const { initPoint, sandboxInitPoint } = paymentResponse.data.data;
      
      if (initPoint || sandboxInitPoint) {
        toast({
          title: "Redirecionando para pagamento...",
          description: "Você será redirecionado para completar o pagamento.",
        });

        setTimeout(() => {
          window.location.href = sandboxInitPoint || initPoint;
        }, 1000);
      } else {
        // Se não tem link (erro), mostrar mensagem
        toast({
          title: "Pedido criado!",
          description: `Pedido ${order.orderNumber} registrado. Você receberá instruções de pagamento por email.`,
        });

        setTimeout(() => {
          navigate(`/payment-pending?order=${order.orderNumber}`);
        }, 2000);
      }

    } catch (error: any) {
      console.error('❌ Erro no checkout:', error);
      toast({
        title: "Erro ao processar pedido",
        description: error.response?.data?.message || error.message || "Tente novamente",
        variant: "destructive"
      });
      setIsProcessing(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Coluna da Esquerda - Formulário */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Dados Pessoais */}
              <div className="bg-card rounded-lg p-6 space-y-4">
                <h2 className="text-xl font-bold">Dados Pessoais</h2>

                <div>
                  <Label htmlFor="name">Nome Completo</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">E-mail</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Telefone</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(00) 00000-0000"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="document">CPF</Label>
                  <Input
                    id="document"
                    name="document"
                    value={formData.document}
                    onChange={handleChange}
                    placeholder="000.000.000-00"
                    required
                  />
                </div>
              </div>

              {/* Endereço */}
              <div className="bg-card rounded-lg p-6 space-y-4">
                <h2 className="text-xl font-bold">Endereço de Entrega</h2>

                <div>
                  <Label htmlFor="zipCode">CEP</Label>
                  <Input
                    id="zipCode"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                    placeholder="00000-000"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="street">Rua</Label>
                  <Input
                    id="street"
                    name="street"
                    value={formData.street}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="number">Número</Label>
                    <Input
                      id="number"
                      name="number"
                      value={formData.number}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="complement">Complemento</Label>
                    <Input
                      id="complement"
                      name="complement"
                      value={formData.complement}
                      onChange={handleChange}
                      placeholder="Opcional"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="neighborhood">Bairro</Label>
                  <Input
                    id="neighborhood"
                    name="neighborhood"
                    value={formData.neighborhood}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">Cidade</Label>
                    <Input
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="state">Estado</Label>
                    <Input
                      id="state"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      placeholder="SP"
                      maxLength={2}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Forma de Pagamento */}
              <div className="bg-card rounded-lg p-6">
                <PaymentMethodSelector
                  selected={paymentMethod}
                  onSelect={setPaymentMethod}
                />

                {/* Formulário específico por método */}
                {paymentMethod === 'credit_card' && (
                  <CreditCardForm onCardDataChange={setCardData} />
                )}
                {paymentMethod === 'pix' && <PixPayment />}
                {paymentMethod === 'boleto' && <BoletoPayment />}
              </div>

              {/* Cupom de Desconto */}
              <div className="bg-card rounded-lg p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Tag className="h-5 w-5" />
                  Cupom de Desconto
                </h3>
                <div className="flex gap-2">
                  <Input
                    placeholder="Digite seu cupom"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleApplyCoupon}
                  >
                    Aplicar
                  </Button>
                </div>
              </div>

              {/* Botão de Finalizar */}
              <Button
                type="submit"
                className="w-full"
                size="lg"
                disabled={isProcessing}
              >
                {isProcessing ? 'Processando...' : 'Finalizar Compra'}
              </Button>
            </form>
          </div>

          {/* Coluna da Direita - Resumo */}
          <div className="lg:col-span-1">
            <CheckoutSummary product={product} discount={discount} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;