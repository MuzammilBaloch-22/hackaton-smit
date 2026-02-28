import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Bell, ChevronDown, LogOut, Activity } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";

interface NavItem {
  icon: string;
  label: string;
  path: string;
}

interface DashboardLayoutProps {
  children: React.ReactNode;
  role: "admin" | "doctor" | "receptionist" | "patient";
  navItems: NavItem[];
  userName?: string; // Optional now
}

const DashboardLayout = ({ children, role, navItems, userName: propUserName }: DashboardLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // Use logged in user's name from AuthContext, fallback to prop
  const userName = user?.full_name || propUserName || "User";

  const roleColors: Record<string, string> = {
    admin: "bg-blue-600", doctor: "bg-emerald-600", receptionist: "bg-amber-600", patient: "bg-indigo-600",
  };

  const planBadge = role === "admin" ? "Pro Plan" : role === "doctor" ? "Doctor" : role === "receptionist" ? "Staff" : "Patient";

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop Sidebar */}
      <aside className={`hidden lg:flex flex-col bg-sidebar transition-all duration-300 ${sidebarOpen ? "w-64" : "w-20"}`}>
        <div className="flex items-center gap-3 px-5 py-5 border-b border-sidebar-border">
          <div className="w-9 h-9 rounded-lg gradient-hero flex items-center justify-center flex-shrink-0">
            <Activity className="w-5 h-5 text-primary-foreground" />
          </div>
          {sidebarOpen && <span className="text-lg font-bold text-sidebar-foreground tracking-tight">MediCore</span>}
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path}
                className={`nav-item ${isActive ? "nav-item-active" : "nav-item-inactive"}`}>
                <span className="text-lg flex-shrink-0">{item.icon}</span>
                {sidebarOpen && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="px-3 pb-4">
          {sidebarOpen && (
            <div className="px-3 py-3 rounded-lg bg-sidebar-accent">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full ${roleColors[role]} flex items-center justify-center text-xs font-bold text-primary-foreground`}>
                  {userName.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-sidebar-foreground truncate">{userName}</p>
                  <p className="text-xs text-sidebar-foreground/60">{planBadge}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-foreground/50 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
            <motion.aside initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed left-0 top-0 bottom-0 w-64 bg-sidebar z-50 lg:hidden flex flex-col">
              <div className="flex items-center justify-between px-5 py-5 border-b border-sidebar-border">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg gradient-hero flex items-center justify-center">
                    <Activity className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <span className="text-lg font-bold text-sidebar-foreground">MediCore</span>
                </div>
                <button onClick={() => setMobileOpen(false)} className="text-sidebar-foreground">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 px-3 py-4 space-y-1">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link key={item.path} to={item.path} onClick={() => setMobileOpen(false)}
                      className={`nav-item ${isActive ? "nav-item-active" : "nav-item-inactive"}`}>
                      <span className="text-lg">{item.icon}</span>
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 border-b border-border bg-card flex items-center justify-between px-4 lg:px-6 flex-shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => { if (window.innerWidth < 1024) setMobileOpen(true); else setSidebarOpen(!sidebarOpen); }}
              className="p-2 rounded-lg hover:bg-accent transition-colors">
              <Menu className="w-5 h-5 text-muted-foreground" />
            </button>
            <h1 className="text-lg font-semibold text-foreground hidden sm:block">
              {navItems.find(i => i.path === location.pathname)?.label || "Dashboard"}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-accent transition-colors">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
            </button>

            <div className="relative">
              <button onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-accent transition-colors">
                <div className={`w-8 h-8 rounded-full ${roleColors[role]} flex items-center justify-center text-xs font-bold text-primary-foreground`}>
                  {userName.split(" ").map(n => n[0]).join("")}
                </div>
                <ChevronDown className="w-4 h-4 text-muted-foreground hidden sm:block" />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 top-12 w-48 bg-card rounded-xl shadow-lg border border-border py-1 z-50">
                  <button onClick={() => { setUserMenuOpen(false); logout(); }}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground hover:bg-accent w-full">
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
