import { useState, useEffect } from "react";
import { Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { storeService } from "@/services/storeService";
import { authService } from "@/services/authService";

export function Settings() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    logo: "",
    primaryColor: "#8B5CF6",
    url: "",
  });

  const { toast } = useToast();

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setIsLoading(true);
      const response = await storeService.getSettings();
      
      if (response.success) {
        setFormData({name: response.data.name,
          bio: response.data.bio || "",
          logo: response.data.logoUrl || "",
          primaryColor: response.data.primaryColor,
          url: response.data.slug,
        });
      }
    } catch (error: any) {
      console.error('Erro ao buscar configurações:', error);
      toast({
        title: "Erro",
        description: "Não foi possível carregar as configurações",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      setIsSaving(true);
      
      const response = await storeService.updateSettings({
        name: formData.name,
        bio: formData.bio,
        slug: formData.url,
        logoUrl: formData.logo || undefined,
        primaryColor: formData.primaryColor
      });

      if (response.success) {
        // Atualiza os dados da loja no localStorage
        const currentStore = authService.getStore();
        if (currentStore) {
          currentStore.name = response.data.name;
          currentStore.slug = response.data.slug;
          localStorage.setItem('linkstyle_store', JSON.stringify(currentStore));
        }

        toast({
          title: "Configurações salvas",
          description: "Suas alterações foram salvas com sucesso.",
        });
      }
    } catch (error: any) {
      console.error('Erro ao salvar configurações:', error);
      toast({
        title: "Erro",
        description: error.response?.data?.message || "Não foi possível salvar as configurações",
        variant: "destructive"
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Configurações</h1>
        <p className="text-muted-foreground">
          Personalize a identidade da sua loja
        </p>
      </div>

      <form onSubmit={handleSave} className="max-w-2xl space-y-6">
        {/* Store Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Informações da Loja</CardTitle>
              <CardDescription>
                Configure o nome e a descrição da sua loja
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome da Loja</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Moda Urbana by Luana"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio da Loja</Label>
                <Textarea
                  id="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  placeholder="Descreva sua loja em poucas palavras"
                  rows={3}
                  maxLength={500}
                />
                <p className="text-xs text-muted-foreground">
                  {formData.bio.length}/500 caracteres
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Logo</CardTitle>
              <CardDescription>
                URL da imagem do logo da sua marca
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {formData.logo && (
                  <div className="flex items-center gap-4">
                    <img
                      src={formData.logo}
                      alt="Logo"
                      className="w-24 h-24 rounded-full object-cover border-2 border-border"
                      onError={(e) => {
                        e.currentTarget.src = 'https://via.placeholder.com/100';
                      }}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setFormData({ ...formData, logo: "" })}
                    >
                      <X className="h-4 w-4 mr-2" />
                      Remover
                    </Button>
                  </div>
                )}
                
                <div className="space-y-2">
                  <Label htmlFor="logo">URL da Imagem</Label>
                  <Input
                    id="logo"
                    value={formData.logo}
                    onChange={handleChange}
                    placeholder="https://exemplo.com/logo.png"
                    type="url"
                  />
                  <p className="text-xs text-muted-foreground">
                    Cole a URL de uma imagem hospedada online
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Appearance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Aparência</CardTitle>
              <CardDescription>
                Personalize as cores da sua loja
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="primaryColor">Cor Primária</Label>
                <div className="flex items-center gap-4">
                  <Input
                    id="primaryColor"
                    type="color"
                    value={formData.primaryColor}
                    onChange={handleChange}
                    className="w-20 h-12 cursor-pointer"
                  />
                  <Input
                    value={formData.primaryColor}
                    onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                    placeholder="#8B5CF6"
                    className="flex-1"
                    pattern="^#[0-9A-Fa-f]{6}$"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Esta cor será usada nos botões e destaques da sua loja
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* URL */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>URL Personalizada</CardTitle>
              <CardDescription>
                Escolha um endereço único para sua loja
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="url">Slug da Loja</Label>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground whitespace-nowrap">
                    linkstyle.app/
                  </span>
                  <Input
                    id="url"
                    value={formData.url}
                    onChange={handleChange}
                    placeholder="modaurbana"
                    className="flex-1"
                    pattern="^[a-z0-9-]+$"
                    required
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Sua loja ficará disponível em: <strong>linkstyle.app/{formData.url}</strong>
                </p>
                <p className="text-xs text-muted-foreground">
                  Use apenas letras minúsculas, números e hífens
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button 
            type="button" 
            variant="outline" 
            className="flex-1"
            onClick={() => fetchSettings()}
          >
            Cancelar
          </Button>
          <Button 
            type="submit" 
            className="flex-1"
            disabled={isSaving}
          >
            {isSaving ? 'Salvando...' : 'Salvar Alterações'}
          </Button>
        </div>
      </form>
    </div>
  );
}