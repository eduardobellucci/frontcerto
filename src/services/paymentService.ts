import { api } from '@/lib/api';

export const paymentService = {
  // Iniciar conexão com Mercado Pago
  initiateConnection: async () => {
    const response = await api.get('/payment/connect');
    return response.data;
  },

  // Verificar status da conexão
  getConnectionStatus: async () => {
    const response = await api.get('/payment/status');
    return response.data;
  },

  // Desconectar Mercado Pago
  disconnect: async () => {
    const response = await api.post('/payment/disconnect');
    return response.data;
  },

  // Criar link de pagamento
  createPaymentLink: async (orderId: string) => {
    const response = await api.post('/payment/create-link', { orderId });
    return response.data;
  }
};