import { Home, Package, ShoppingCart, Settings as SettingsIcon, CreditCard, DollarSign, Crown, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

type Page = "home" | "products" | "orders" | "balance" | "plans" | "settings" | "checkout" | "admin";

interface DashboardSidebarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  isAdmin?: boolean; // 👈 NOVO
}

export function DashboardSidebar({ 
  currentPage, 
  onPageChange, 
  collapsed, 
  onToggleCollapse,
  isAdmin = false // 👈 NOVO
}: DashboardSidebarProps) {
  const menuItems = [
    { id: "home" as Page, icon: Home, label: "Dashboard" },
    { id: "products" as Page, icon: Package, label: "Produtos" },
    { id: "orders" as Page, icon: ShoppingCart, label: "Pedidos" },
    { id: "balance" as Page, icon: DollarSign, label: "Saldo" }, // 👈 NOVO
    { id: "plans" as Page, icon: Crown, label: "Planos" }, // 👈 NOVO
    { id: "checkout" as Page, icon: CreditCard, label: "Checkout" },
    { id: "settings" as Page, icon: SettingsIcon, label: "Configurações" },
  ];

  // Adiciona item Admin se for admin
  if (isAdmin) {
    menuItems.push({
      id: "admin" as Page,
      icon: Shield,
      label: "Admin"
    });
  }

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-full bg-card border-r border-border transition-all duration-300 z-40",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-center border-b border-border">
        <button
          onClick={onToggleCollapse}
          className="flex items-center gap-3 hover:opacity-80 transition-opacity"
        >
          {collapsed ? (
            <span className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent">
              L
            </span>
          ) : (
            <span className="text-xl font-bold bg-gradient-hero bg-clip-text text-transparent">
              LinkStyle
            </span>
          )}
        </button>
      </div>

      {/* Menu Items */}
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              {!collapsed && <span className="font-medium">{item.label}</span>}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}