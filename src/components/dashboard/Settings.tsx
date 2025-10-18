import { useState } from "react";
import { Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { storeMock } from "@/data/mockData";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

export function Settings() {
  const [formData, setFormData] = useState({
    name: storeMock.name,
    bio: storeMock.bio,
    logo: storeMock.logo,
    primaryColor: storeMock.primaryColor,
    url: storeMock.url,
  });

  const { toast } = useToast();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Salvar configurações:", formData);
    toast({
      title: "Configurações salvas",
      description: "Suas alterações foram salvas com sucesso.",
    });
  };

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
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Moda Urbana by Luana"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio da Loja</Label>
                <Textarea
                  id="bio"
                  value={formData.bio}
                  onChange={(e) =>
                    setFormData({ ...formData, bio: e.target.value })
                  }
                  placeholder="Descreva sua loja em poucas palavras"
                  rows={3}
                />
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
                Faça upload do logo da sua marca
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-6">
                <div className="relative">
                  <img
                    src={formData.logo}
                    alt="Logo"
                    className="w-24 h-24 rounded-full object-cover border-2 border-border"
                  />
                  {formData.logo && (
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      className="absolute -top-2 -right-2 h-6 w-6"
                      onClick={() => setFormData({ ...formData, logo: "" })}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  )}
                </div>

                <Button type="button" variant="outline" className="gap-2">
                  <Upload className="h-4 w-4" />
                  Alterar Logo
                </Button>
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
                <Label htmlFor="color">Cor Primária</Label>
                <div className="flex items-center gap-4">
                  <Input
                    id="color"
                    type="color"
                    value={formData.primaryColor}
                    onChange={(e) =>
                      setFormData({ ...formData, primaryColor: e.target.value })
                    }
                    className="w-20 h-12 cursor-pointer"
                  />
                  <Input
                    value={formData.primaryColor}
                    onChange={(e) =>
                      setFormData({ ...formData, primaryColor: e.target.value })
                    }
                    placeholder="#8B5CF6"
                    className="flex-1"
                  />
                </div>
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
                <Label htmlFor="url">URL da Loja</Label>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    linkstyle.app/
                  </span>
                  <Input
                    id="url"
                    value={formData.url}
                    onChange={(e) =>
                      setFormData({ ...formData, url: e.target.value })
                    }
                    placeholder="modaurbana"
                    className="flex-1"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Sua loja ficará disponível em: linkstyle.app/{formData.url}
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button type="button" variant="outline" className="flex-1">
            Cancelar
          </Button>
          <Button type="submit" className="flex-1">
            Salvar Alterações
          </Button>
        </div>
      </form>
    </div>
  );
}
