import { api } from '@/lib/api';

export interface Balance {
  available: number;
  pending: number;
  total: number;
}

export interface Transaction {
  _id: string;
  type: string;
  status: string;
  grossAmount: number;
  platformFeeAmount: number;
  netAmount: number;
  description: string;
  paymentMethod: string;
  createdAt: string;
}

export interface BankAccount {
  bankCode: string;
  bankName: string;
  accountType: 'checking' | 'savings';
  accountNumber: string;
  accountDigit: string;
  agencyNumber: string;
  agencyDigit?: string;
  holderName: string;
  holderDocument: string;
}

export const balanceService = {
  // Buscar saldo
  getBalance: async () => {
    const response = await api.get('/balance');
    return response.data;
  },

  // Buscar estatísticas
  getBalanceStats: async () => {
    const response = await api.get('/balance/stats');
    return response.data;
  },

  // Buscar transações
  getTransactions: async (params?: {
    type?: string;
    status?: string;
    startDate?: string;
    endDate?: string;
    limit?: number;
    page?: number;
  }) => {
    const response = await api.get('/balance/transactions', { params });
    return response.data;
  },

  // Configurar conta bancária
  setBankAccount: async (bankAccount: BankAccount) => {
    const response = await api.post('/balance/bank-account', bankAccount);
    return response.data;
  },

  // Buscar conta bancária
  getBankAccount: async () => {
    const response = await api.get('/balance/bank-account');
    return response.data;
  }
};