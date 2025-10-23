import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import CatalogExample from "./pages/CatalogExample";
import Checkout from "./pages/Checkout"; // 👈 NOVO
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";

const queryClient = new QueryClient();
 console.warn("Aqui");
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          
          {/* Rota protegida */}
          <Route 
            path="/dashboard" 
            element={
              
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          
          {/* Catálogo de exemplo */}
          <Route path="/exemplo" element={<CatalogExample />} />
          
          {/* Checkout público */}
          
           <Route path="/checkout/:productId" element={<Checkout />} />
          {/* Catálogo dinâmico por slug */}
          <Route path="/:slug" element={<CatalogExample />} />
          
          {/* 404 - deve ficar por último */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
