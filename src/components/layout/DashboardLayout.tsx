import { useState, ReactNode } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { GradientCard } from "@/components/ui/gradient-card";
import {
  LayoutDashboard,
  CreditCard,
  Users,
  LogOut,
  Code,
  FileText,
  BarChart3,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import rootpayLogo from "@/assets/logo.png";

interface DashboardLayoutProps {
  children: ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function DashboardLayout({ children, activeTab, onTabChange }: DashboardLayoutProps) {
  const { user, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleTabChange = (tab: string) => {
    onTabChange(tab);
    setIsSidebarOpen(false);
  };

  const merchantTabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: CreditCard },
    { id: 'settlements', label: 'Settlements', icon: FileText },
    { id: 'developer', label: 'Developer', icon: Code },
  ];

  const adminTabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'merchants', label: 'Merchants', icon: Users },
    { id: 'transactions', label: 'Transactions', icon: CreditCard },
    { id: 'settlements', label: 'Settlements', icon: FileText },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  const tabs = user?.role === 'admin' ? adminTabs : merchantTabs;

  const SidebarContent = () => (
    <GradientCard
      variant="elevated"
      className={cn(
        // mobile → full height
        "h-full flex flex-col bg-background/95 backdrop-blur-md",
        // desktop → boxed panel
        "md:rounded-xl md:shadow-md md:sticky md:top-24 md:h-[calc(100vh-8rem)]"
      )}
    >
      <div className="flex flex-col h-full">
        {/* Mobile header */}
        <div className="flex justify-between items-center p-4 border-b border-white/10 md:hidden">
          <img src={rootpayLogo} alt="RootPay Logo" className="h-10 w-auto" />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsSidebarOpen(false)}
            className="bg-[#2a9d90]"
          >
            <X className="h-5 w-5 text-white" />
          </Button>
        </div>

        {/* Mobile user info */}
        <div className="p-4 border-b border-white/10 md:hidden">
          <div className="font-medium">{user?.name}</div>
          <div className="text-sm">{user?.email}</div>
          <div className="text-xs text-[#0C3B90] font-bold mt-1">
            {user?.role === "admin" ? "Admin Portal" : "Merchant Portal"}
          </div>
        </div>

        {/* Nav - scrollable */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {tabs.map((tab) => (
            <Button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              variant={activeTab === tab.id ? "default" : "ghost"}
              className={cn(
                "w-full justify-start",
                activeTab === tab.id &&
                "bg-gradient-to-r from-primary to-primary-glow text-primary-foreground"
              )}
            >
              <tab.icon className="h-4 w-4 mr-3" />
              {tab.label}
            </Button>
          ))}
        </nav>

        {/* Mobile logout */}
        <div className="p-4 border-t border-white/10 md:hidden">
          <Button onClick={logout} variant="ghost" className="w-full justify-start">
            <LogOut className="h-4 w-4 mr-3" />
            Logout
          </Button>
        </div>
      </div>
    </GradientCard>
  );


  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-primary/5">
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Left Side: Logo */}
            <div>
              <img src={rootpayLogo} alt="RootPay Logo" className="h-15 w-[150px] sm:h-15 sm:w-[150px]" />
            </div>

            {/* Right Side: Hamburger on mobile, User Info on desktop */}
            <div>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setIsSidebarOpen(true)}
              >
                <Menu className="h-6 w-6" />
              </Button>

              <div className="hidden md:flex items-center space-x-2 sm:space-x-4">

                <Button onClick={logout} variant="outline" size="sm" className="hidden md:inline-flex items-center">
                  <LogOut className="h-4 w-4 mr-2" />
                  <span>Logout</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="fixed inset-0 bg-black/60 z-40 md:hidden" style={{ display: isSidebarOpen ? 'block' : 'none' }} onClick={() => setIsSidebarOpen(false)} />

      <div className="container mx-auto px-4 py-6 md:py-8">
        <div className="flex flex-col md:flex-row md:gap-8">
          <aside
            className={cn(
              // mobile → slide-in full height
              "fixed top-0 left-0 h-full w-64 transform transition-transform duration-300 ease-in-out z-50",
              // desktop → normal sidebar
              "md:relative md:h-auto md:w-64 md:flex-shrink-0 md:transform-none",
              isSidebarOpen ? "translate-x-0" : "-translate-x-full"
            )}

          >


            <SidebarContent />
          </aside>


          <main className="flex-1 mt-6 md:mt-0">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}