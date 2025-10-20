import { api } from '@/lib/api';
import { BankAccount } from './balanceService';

export interface Withdrawal {
  _id: string;
  userId: string;
  storeId: string;
  amount: number;
  fee: number;
  netAmount: number;
  bankAccount: BankAccount;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';
  requestedAt: string;
  processedAt?: string;
  completedAt?: string;
  notes?: string;
}

export const withdrawalService = {
  // Solicitar saque
  requestWithdrawal: async (data: {
    amount: number;
    bankAccount?: BankAccount;
  }) => {
    const response = await api.post('/withdrawal/request', data);
    return response.data;
  },

  // Listar meus saques
  getMyWithdrawals: async (params?: {
    status?: string;
    limit?: number;
    page?: number;
  }) => {
    const response = await api.get('/withdrawal/my-withdrawals', { params });
    return response.data;
  },

  // Cancelar saque
  cancelWithdrawal: async (id: string) => {
    const response = await api.post(`/withdrawal/${id}/cancel`);
    return response.data;
  }
};