import { api } from '@/lib/api';

export interface Plan {
  id: string;
  name: string;
  price: number;
  platformFee: number;
  limits: {
    maxProducts: number;
    customDomain: boolean;
    analytics: boolean;
  };
}

export interface Subscription {
  _id: string;
  userId: string;
  storeId: string;
  plan: 'free' | 'pro' | 'studio';
  status: string;
  monthlyPrice: number;
  platformFeePercentage: number;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  limits: {
    maxProducts: number;
    customDomain: boolean;
    analytics: boolean;
  };
}

export const subscriptionService = {
  // Listar planos disponíveis
  getPlans: async () => {
    const response = await api.get('/subscription/plans');
    return response.data;
  },

  // Minha assinatura
  getMySubscription: async () => {
    const response = await api.get('/subscription/my-subscription');
    return response.data;
  },

  // Verificar limites
  checkLimits: async () => {
    const response = await api.get('/subscription/check-limits');
    return response.data;
  },

  // Mudar plano
  changePlan: async (plan: 'free' | 'pro' | 'studio') => {
    const response = await api.post('/subscription/change-plan', { plan });
    return response.data;
  },

  // Cancelar assinatura
  cancelSubscription: async () => {
    const response = await api.post('/subscription/cancel');
    return response.data;
  }
};