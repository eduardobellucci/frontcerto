import { api } from '@/lib/api';

export interface CreateOrderData {
  storeSlug: string;
  items: {
    productId: string;
    quantity: number;
    size?: string;
  }[];
  customer: {
    name: string;
    email: string;
    phone: string;
    address: {
      street: string;
      number: string;
      complement?: string;
      neighborhood: string;
      city: string;
      state: string;
      zipCode: string;
    };
  };
  paymentMethod: 'Pix' | 'Cartão' | 'Boleto';
  notes?: string;
}

export const orderService = {
  // Criar pedido (público)
  createOrder: async (data: CreateOrderData) => {
    const response = await api.post('/orders/create', data);
    return response.data;
  },

  // Listar pedidos da loja
  getStoreOrders: async (params?: { status?: string; limit?: number; page?: number }) => {
    const response = await api.get('/orders', { params });
    return response.data;
  },

  // Buscar pedido por ID
  getOrderById: async (id: string) => {
    const response = await api.get(`/orders/${id}`);
    return response.data;
  },

  // Atualizar status do pedido
  updateOrderStatus: async (id: string, status: string, notes?: string) => {
    const response = await api.patch(`/orders/${id}/status`, { status, notes });
    return response.data;
  },

  // Rastrear pedido (público)
  trackOrder: async (orderNumber: string) => {
    const response = await api.get(`/orders/track/${orderNumber}`);
    return response.data;
  },

  // Buscar métricas
  getMetrics: async () => {
    const response = await api.get('/orders/metrics');
    return response.data;
  }
};