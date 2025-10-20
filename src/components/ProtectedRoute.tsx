import { Navigate } from 'react-router-dom';
import { authService } from '@/services/authService';
import { useEffect, useState } from 'react';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const [isChecking, setIsChecking] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    console.log('🔒 ProtectedRoute: Verificando autenticação...');
    
    // Pequeno delay para garantir que o localStorage foi atualizado
    const timer = setTimeout(() => {
      const authenticated = authService.isAuthenticated();
      console.log('🔒 ProtectedRoute: Resultado =', authenticated);
      
      setIsAuthenticated(authenticated);
      setIsChecking(false);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  if (isChecking) {
    console.log('⏳ ProtectedRoute: Aguardando verificação...');
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    console.log('❌ ProtectedRoute: NÃO autenticado, redirecionando para /');
    return <Navigate to="/" replace />;
  }

  console.log('✅ ProtectedRoute: Autenticado, renderizando children');
  return <>{children}</>;
};

export default ProtectedRoute;