import { ExternalLink, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { authService } from "@/services/authService";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

interface DashboardHeaderProps {
  sidebarCollapsed: boolean;
}

export function DashboardHeader({ sidebarCollapsed }: DashboardHeaderProps) {
  const navigate = useNavigate();
  const [store, setStore] = useState<any>(null);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Buscar dados do localStorage
    const storeData = authService.getStore();
    const userData = authService.getUser();
    
    console.log('📦 Store data:', storeData);
    console.log('👤 User data:', userData);
    
    setStore(storeData);
    setUser(userData);
  }, []);

  const handleViewStore = () => {
    if (store?.slug) {
      const storeUrl = `/${store.slug}`;
      console.log('🔗 Abrindo loja:', storeUrl);
      window.open(storeUrl, '_blank');
    } else {
      console.error('❌ Slug da loja não encontrado:', store);
      alert('Erro: Slug da loja não encontrado. Configure nas Configurações.');
    }
  };

  const handleLogout = () => {
    if (confirm('Tem certeza que deseja sair?')) {
      authService.logout();
    }
  };

  return (
    <header
      className="fixed top-0 right-0 h-16 bg-background/95 backdrop-blur-sm border-b border-border z-30 transition-all duration-300"
      style={{
        left: sidebarCollapsed ? "4rem" : "16rem",
      }}
    >
      <div className="h-full flex items-center justify-between px-6">
        <div>
          <h2 className="text-lg font-semibold">{store?.name || 'Minha Loja'}</h2>
          {store?.slug ? (
            <p className="text-xs text-muted-foreground">
              linkstyle.app/{store.slug}
            </p>
          ) : (
            <p className="text-xs text-red-500">
              Configure o slug nas Configurações
            </p>
          )}
        </div>

        <div className="flex items-center gap-4">
          {store?.slug ? (
            <Button variant="outline" onClick={handleViewStore} className="gap-2">
              <ExternalLink className="h-4 w-4" />
              Ver minha loja
            </Button>
          ) : (
            <Button 
              variant="outline" 
              onClick={() => navigate('/dashboard')} 
              className="gap-2"
              disabled
            >
              <ExternalLink className="h-4 w-4" />
              Configure o slug
            </Button>
          )}

          <Button 
            variant="ghost" 
            size="icon"
            onClick={handleLogout}
            title="Sair"
          >
            <LogOut className="h-5 w-5" />
          </Button>

          <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-white font-semibold">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
        </div>
      </div>
    </header>
  );
}