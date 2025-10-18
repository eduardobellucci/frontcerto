import { useState } from "react";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardHome } from "@/components/dashboard/DashboardHome";
import { Products } from "@/components/dashboard/Products";
import { Orders } from "@/components/dashboard/Orders";
import { Checkout } from "@/components/dashboard/Checkout";
import { Settings } from "@/components/dashboard/Settings";
import { Toaster } from "@/components/ui/toaster";

export default function Dashboard() {
  const [currentSection, setCurrentSection] = useState("home");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderSection = () => {
    switch (currentSection) {
      case "home":
        return <DashboardHome />;
      case "products":
        return <Products />;
      case "orders":
        return <Orders />;
      case "checkout":
        return <Checkout />;
      case "settings":
        return <Settings />;
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar
        currentSection={currentSection}
        onSectionChange={setCurrentSection}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <DashboardHeader sidebarCollapsed={sidebarCollapsed} />

      <main
        className="transition-all duration-300 pt-16"
        style={{
          marginLeft: sidebarCollapsed ? "4rem" : "16rem",
        }}
      >
        <div className="container mx-auto p-6 md:p-8">
          {renderSection()}
        </div>
      </main>

      <Toaster />
    </div>
  );
}
