import { api } from '@/lib/api';

export const adminService = {
  // Dashboard
  getDashboard: async () => {
    const response = await api.get('/admin/dashboard');
    return response.data;
  },

  // Usuários
  getAllUsers: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
  }) => {
    const response = await api.get('/admin/users', { params });
    return response.data;
  },

  // Promover a admin
  promoteToAdmin: async (userId: string) => {
    const response = await api.post(`/admin/users/${userId}/promote`);
    return response.data;
  },

  // Transações
  getAllTransactions: async (params?: {
    page?: number;
    limit?: number;
    type?: string;
    status?: string;
  }) => {
    const response = await api.get('/admin/transactions', { params });
    return response.data;
  },

  // Saques
  getAllWithdrawals: async (params?: {
    page?: number;
    limit?: number;
    status?: string;
  }) => {
    const response = await api.get('/admin/withdrawals', { params });
    return response.data;
  },

  // Aprovar saque
  approveWithdrawal: async (id: string, adminNotes?: string) => {
    const response = await api.post(`/admin/withdrawals/${id}/approve`, { adminNotes });
    return response.data;
  },

  // Completar saque
  completeWithdrawal: async (id: string, transferId?: string, adminNotes?: string) => {
    const response = await api.post(`/admin/withdrawals/${id}/complete`, { 
      transferId, 
      adminNotes 
    });
    return response.data;
  },

  // Rejeitar saque
  rejectWithdrawal: async (id: string, adminNotes: string) => {
    const response = await api.post(`/admin/withdrawals/${id}/reject`, { adminNotes });
    return response.data;
  }
};