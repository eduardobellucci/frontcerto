import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { authService } from "@/services/authService";
import { useToast } from "@/hooks/use-toast";
import { AlertCircle } from "lucide-react";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoginModal = ({ isOpen, onClose }: LoginModalProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    console.log('🚀 Iniciando', isLogin ? 'login' : 'registro');

    try {
      if (isLogin) {
        // LOGIN
        console.log('🔐 Fazendo login...');
        
        const response = await authService.login({
          email: formData.email,
          password: formData.password
        });

        console.log('✅ Login bem-sucedido!', response);

        // Verificar se salvou no localStorage
        const token = localStorage.getItem('linkstyle_token');
        console.log('🔍 Token no localStorage:', token ? 'ENCONTRADO' : 'NÃO ENCONTRADO');

        toast({
          title: "Login realizado!",
          description: `Bem-vindo de volta, ${response.data.user.name}!`,
        });

        // Fechar modal
        onClose();
        
        // Aguardar um pouco mais antes de redirecionar
        console.log('⏳ Aguardando antes de redirecionar...');
        await new Promise(resolve => setTimeout(resolve, 300));
        
        console.log('🔄 Redirecionando para /dashboard');
        navigate('/dashboard', { replace: true });

      } else {
        // REGISTRO
        if (!formData.name) {
          setError('Por favor, informe seu nome');
          setIsLoading(false);
          return;
        }

        console.log('📝 Criando conta...');

        const response = await authService.register({
          name: formData.name,
          email: formData.email,
          password: formData.password
        });

        console.log('✅ Conta criada!', response);

        // Verificar se salvou no localStorage
        const token = localStorage.getItem('linkstyle_token');
        console.log('🔍 Token no localStorage:', token ? 'ENCONTRADO' : 'NÃO ENCONTRADO');

        toast({
          title: "Conta criada!",
          description: `Bem-vindo, ${response.data.user.name}!`,
        });

        // Fechar modal
onClose();

// 🕒 Aguarda o localStorage salvar corretamente
await new Promise(resolve => setTimeout(resolve, 500));

// 🚨 Confere se o token foi salvo
const savedToken = localStorage.getItem('linkstyle_token');
if (!savedToken) {
  console.warn("🚫 Token não encontrado após login!");
  toast({
    title: "Erro",
    description: "Falha ao autenticar. Tente novamente.",
    variant: "destructive"
  });
  setIsLoading(false);
  return;
}

console.log("✅ Token confirmado, redirecionando...");
navigate('/dashboard', { replace: true });
      }
    } catch (error: any) {
      console.error('❌ Erro na autenticação:', error);
      if (error.response?.status === 401) {
  setError("Email ou senha inválidos");
  toast({
    title: "Credenciais incorretas",
    description: "Verifique seu email e senha e tente novamente.",
    variant: "destructive"
  });
  setIsLoading(false);
  return;
}
      let errorMessage = 'Erro ao processar requisição';
      
      if (error.response) {
        console.error('📥 Resposta do servidor:', error.response);
        errorMessage = error.response.data?.message || errorMessage;
      } else if (error.request) {
        console.error('📡 Erro de rede:', error.request);
        errorMessage = 'Erro de conexão. Verifique se o backend está rodando.';
      } else {
        console.error('⚠️ Erro:', error.message);
        errorMessage = error.message;
      }
      
      setError(errorMessage);
      
      toast({
        title: "Erro",
        description: errorMessage,
        variant: "destructive"
      });

      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('');
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">
            {isLogin ? 'Entrar no' : 'Criar conta no'}{" "}
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              LinkStyle
            </span>
          </DialogTitle>
          <DialogDescription className="text-center">
            {isLogin 
              ? 'Entre com sua conta para acessar seu painel'
              : 'Crie sua conta e comece a vender online'
            }
          </DialogDescription>
        </DialogHeader>
        
        <form className="space-y-4 mt-4" onSubmit={handleSubmit}>
          {/* Mensagem de erro */}
          {error && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-600">
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          {!isLogin && (
            <div className="space-y-2">
              <Label htmlFor="name">Nome Completo</Label>
              <Input
                id="name"
                type="text"
                placeholder="Seu nome"
                className="h-11"
                value={formData.name}
                onChange={handleChange}
                required={!isLogin}
                disabled={isLoading}
              />
            </div>
          )}
          
          <div className="space-y-2">
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              type="email"
              placeholder="seu@email.com"
              className="h-11"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={isLoading}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password">Senha</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              className="h-11"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={6}
              disabled={isLoading}
            />
            {!isLogin && (
              <p className="text-xs text-muted-foreground">
                Mínimo de 6 caracteres
              </p>
            )}
          </div>

          <Button 
            type="submit" 
            variant="hero" 
            className="w-full" 
            size="lg"
            disabled={isLoading}
          >
            {isLoading ? 'Processando...' : (isLogin ? 'Entrar' : 'Criar conta')}
          </Button>

          <div className="text-center text-sm text-muted-foreground">
            {isLogin ? 'Não tem uma conta?' : 'Já tem uma conta?'}{" "}
            <button
              type="button"
              className="text-primary font-semibold hover:underline"
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
              }}
              disabled={isLoading}
            >
              {isLogin ? 'Criar conta grátis' : 'Fazer login'}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default LoginModal;
