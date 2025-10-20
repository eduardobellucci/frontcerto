import { api } from '@/lib/api';

export interface Product {
  _id: string;
  storeId: string;
  name: string;
  price: number;
  oldPrice?: number;
  sizes: string[];
  paymentMethods: string[];
  imageUrl: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProductData {
  name: string;
  price: number;
  oldPrice?: number;
  sizes: string[];
  paymentMethods: string[];
  imageUrl: string;
}

export const productService = {
  // Listar meus produtos
  getMyProducts: async () => {
    const response = await api.get('/products');
    return response.data;
  },

  // Buscar produto por ID
  getProductById: async (id: string) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  // Criar produto
  createProduct: async (data: CreateProductData) => {
    const response = await api.post('/products', data);
    return response.data;
  },

  // Atualizar produto
  updateProduct: async (id: string, data: Partial<CreateProductData>) => {
    const response = await api.put(`/products/${id}`, data);
    return response.data;
  },

  // Deletar produto
  deleteProduct: async (id: string) => {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  },

  // Ativar/Desativar produto
  toggleProductStatus: async (id: string) => {
    const response = await api.patch(`/products/${id}/toggle`);
    return response.data;
  },

  // Buscar produtos públicos (por slug da loja)
  getPublicProducts: async (slug: string) => {
    const response = await api.get(`/products/public/${slug}`);
    return response.data;
  }
};