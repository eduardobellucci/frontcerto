import { api } from '@/lib/api';

export interface StoreSettings {
  name: string;
  bio: string;
  slug: string;
  logoUrl?: string;
  primaryColor: string;
}

export const storeService = {
  // Buscar configurações da loja
  getSettings: async () => {
    const response = await api.get('/store/settings');
    return response.data;
  },

  // Atualizar configurações
  updateSettings: async (data: Partial<StoreSettings>) => {
    const response = await api.put('/store/settings', data);
    return response.data;
  },

  // Verificar disponibilidade de slug
  checkSlug: async (slug: string) => {
    const response = await api.get(`/store/check-slug/${slug}`);
    return response.data;
  }
};