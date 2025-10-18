import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { storeMock } from "@/data/mockData";

interface DashboardHeaderProps {
  sidebarCollapsed: boolean;
}

export function DashboardHeader({ sidebarCollapsed }: DashboardHeaderProps) {
  const handleViewStore = () => {
    console.log("Ver loja:", storeMock.url);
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
          <h2 className="text-lg font-semibold">{storeMock.name}</h2>
          <p className="text-xs text-muted-foreground">
            linkstyle.app/{storeMock.url}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={handleViewStore} className="gap-2">
            <ExternalLink className="h-4 w-4" />
            Ver minha loja
          </Button>

          <div className="w-10 h-10 rounded-full bg-gradient-primary" />
        </div>
      </div>
    </header>
  );
}
