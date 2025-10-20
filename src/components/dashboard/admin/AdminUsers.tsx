import { useState, useEffect } from "react";
import { Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { adminService } from "@/services/adminService";

export function AdminUsers() {
  const [users, setUsers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchUsers();
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      const response = await adminService.getAllUsers({
        search: search || undefined,
        limit: 50
      });

      if (response.success) {
        setUsers(response.data.users);
      }
    } catch (error: any) {
      console.error('Erro ao buscar usuários:', error);
      toast({
        title: "Erro",
        description: "Não foi possível carregar os usuários",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handlePromoteToAdmin = async (userId: string, userName: string) => {
    if (!confirm(`Tem certeza que deseja promover ${userName} a administrador?`)) {
      return;
    }

    try {
      await adminService.promoteToAdmin(userId);
      
      toast({
        title: "Usuário promovido",
        description: `${userName} agora é administrador`,
      });

      fetchUsers();
    } catch (error: any) {
      console.error('Erro ao promover usuário:', error);
      toast({
        title: "Erro",
        description: error.response?.data?.message || "Não foi possível promover o usuário",
        variant: "destructive"
      });
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Usuários</CardTitle>
          <Input
            placeholder="Buscar por nome ou email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-xs"
          />
        </div>
      </CardHeader>
      <CardContent>
        {users.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            Nenhum usuário encontrado
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Usuário
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Saldo
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Data de Cadastro
                  </th>
                 <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Data de Cadastro
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-muted-foreground">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody>
                {users.map((user: any) => (
                  <tr
                    key={user._id}
                    className="border-b border-border hover:bg-muted/50 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-white font-semibold">
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-semibold text-green-600">
                          {formatCurrency(user.balance?.total || 0)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Disponível: {formatCurrency(user.balance?.available || 0)}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm">
                      {new Date(user.createdAt).toLocaleDateString('pt-BR')}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        {user.isAdmin && (
                          <Badge variant="outline" className="bg-purple-500/10 text-purple-500 border-purple-500/20">
                            Admin
                          </Badge>
                        )}
                        {user.isEmailVerified && (
                          <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">
                            Verificado
                          </Badge>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right">
                      {!user.isAdmin && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handlePromoteToAdmin(user._id, user.name)}
                          className="gap-2"
                        >
                          <Shield className="h-4 w-4" />
                          Promover a Admin
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}