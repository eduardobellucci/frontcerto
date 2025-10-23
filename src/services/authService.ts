import { api } from '@/lib/api';

export interface RegisterData {
  email: string;
  password: string;
  name: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: {
      id: string;
      email: string;
      name: string;
      avatarUrl?: string;
      isAdmin?: boolean;
    };
    store: {
      id: string;
      name: string;
      slug: string;
      url: string;
    } | null;
  };
}
console.log("🟡 aqui");
export const authService = {
  // Registro
  register: async (data: RegisterData): Promise<AuthResponse> => {
    try {
      const response = await api.post('/auth/register', data);
      
      console.log('📝 Resposta do registro:', response.data);
      
      // Salva token e dados do usuário
      if (response.data.success && response.data.data) {
        const { token, user, store } = response.data.data;
        
        localStorage.setItem('linkstyle_token', token);
        localStorage.setItem('linkstyle_user', JSON.stringify(user));
        localStorage.setItem('linkstyle_store', JSON.stringify(store));
        
        console.log('✅ Dados salvos no localStorage:', {
          token: token.substring(0, 20) + '...',
          user,
          store
        });
      }
      
      return response.data;
    } catch (error: any) {
      console.error('❌ Erro no registro:', error);
      throw error;
    }
  },

  // Login
  login: async (data: LoginData): Promise<AuthResponse> => {
    try {
      console.log("🟡 Tentando login com:", data);
      console.log('🔐 Enviando requisição de login...');
      const response = await api.post('/auth/login', data);

      console.log('📥 Resposta do login:', response.data);
      
      // Salva token e dados do usuário
      if (response.data.success && response.data.data) {
        const { token, user, store } = response.data.data;
        
        console.log('💾 Salvando no localStorage...');
        localStorage.setItem('linkstyle_token', token);
        localStorage.setItem('linkstyle_user', JSON.stringify(user));
        localStorage.setItem('linkstyle_store', JSON.stringify(store));
        
        console.log('✅ Dados salvos com sucesso!');
        console.log('Token:', token.substring(0, 20) + '...');
        console.log('User:', user);
        console.log('Store:', store);
      } else {
        console.error('⚠️ Resposta sem dados:', response.data);
      }
      
      return response.data;
    } catch (error: any) {
      console.error('❌ Erro no login:', error);
      throw error;
    }
  },

  // Buscar perfil
  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  },

  // Logout
  logout: () => {
    localStorage.removeItem('linkstyle_token');
    localStorage.removeItem('linkstyle_user');
    localStorage.removeItem('linkstyle_store');
    window.location.href = '/';
  },

  // Verificar se está autenticado
  isAuthenticated: (): boolean => {
    const token = localStorage.getItem('linkstyle_token');
    const isAuth = !!token;
    console.log('🔍 Verificando autenticação:', isAuth ? 'AUTENTICADO' : 'NÃO AUTENTICADO');
    return isAuth;
  },

  // Pegar dados do usuário do localStorage
  getUser: () => {
    const user = localStorage.getItem('linkstyle_user');
    return user ? JSON.parse(user) : null;
  },

  // Pegar dados da loja do localStorage
  getStore: () => {
    const store = localStorage.getItem('linkstyle_store');
    return store ? JSON.parse(store) : null;
  }
};