import axios from 'axios';

// URL base da API
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

console.log('🌐 API Base URL:', API_BASE_URL);

// Instância do axios
export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token em todas as requisições
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('linkstyle_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('🔑 Token adicionado na requisição');
    }
    return config;
  },
  (error) => {
    console.error('❌ Erro no interceptor de request:', error);
    return Promise.reject(error);
  }
);

// Interceptor para tratar erros de autenticação
api.interceptors.response.use(
  (response) => {
    console.log('✅ Resposta recebida:', response.config.url, response.status);
    return response;
  },
  (error) => {
    console.error('❌ Erro na resposta:', error);
    
    // IMPORTANTE: Só redireciona se for erro 401 E não for rota de login/register
    if (error.response?.status === 401) {
      const url = error.config?.url || '';
      
      // Se for erro 401 nas rotas de login/register, NÃO redireciona
      if (url.includes('/auth/login') || url.includes('/auth/register')) {
        console.log('⚠️ Erro 401 em rota de autenticação, não redirecionando');
        return Promise.reject(error);
      }
      
      // Se for 401 em outras rotas, limpa e redireciona
      console.log('🚪 Token inválido/expirado, redirecionando para login');
      localStorage.removeItem('linkstyle_token');
      localStorage.removeItem('linkstyle_user');
      localStorage.removeItem('linkstyle_store');
      
      // Só redireciona se não estiver na home
      if (window.location.pathname !== '/') {
        window.location.href = '/';
      }
    }
    
    return Promise.reject(error);
  }
);