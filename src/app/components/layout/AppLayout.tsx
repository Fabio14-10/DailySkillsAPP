import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import {
  Calendar, LayoutDashboard, Users, Bell, Settings,
  LogOut, Menu, X, ChevronRight, Activity
} from "lucide-react";

const navItems = [
  { path: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { path: "/routines", icon: Calendar, label: "Rutinas" },
  { path: "/family", icon: Users, label: "Familia" },
  { path: "/patient", icon: Activity, label: "Vista Paciente" },
];

interface AppLayoutProps {
  children: React.ReactNode;
  title?: string;
}

export function AppLayout({ children, title }: AppLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex" style={{ background: "#F8F7FF", fontFamily: "'Inter', sans-serif" }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full z-50 flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static lg:z-auto ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ width: "260px", background: "#0D0B2B" }}
      >
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #7C78C8, #A8A5E0)" }}>
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white" style={{ fontFamily: "Georgia, serif", fontSize: "0.95rem", fontWeight: 700 }}>DAILY SKILLS</p>
                <p className="text-white/30 text-xs tracking-widest">APP</p>
              </div>
            </div>
            <button className="lg:hidden text-white/40" onClick={() => setSidebarOpen(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* User info */}
        <div className="px-4 py-4 mx-4 my-4 rounded-xl" style={{ background: "rgba(124,120,200,0.15)" }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm text-white" style={{ background: "linear-gradient(135deg, #7C78C8, #A8A5E0)" }}>
              MG
            </div>
            <div>
              <p className="text-white text-sm font-semibold">María González</p>
              <p className="text-white/40 text-xs">Familiar / Cuidadora</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-4 space-y-1">
          <p className="text-white/30 text-xs uppercase tracking-widest px-3 mb-3">Principal</p>
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => { navigate(item.path); setSidebarOpen(false); }}
                className="w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all"
                style={{
                  background: active ? "linear-gradient(135deg, #7C78C8, #5B57B8)" : "transparent",
                  color: active ? "white" : "rgba(255,255,255,0.5)",
                }}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">{item.label}</span>
                {active && <ChevronRight className="w-4 h-4 ml-auto" />}
              </button>
            );
          })}

          <div className="border-t border-white/10 pt-4 mt-4">
            <p className="text-white/30 text-xs uppercase tracking-widest px-3 mb-3">Configuración</p>
            <button className="w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-white/50 hover:text-white hover:bg-white/5">
              <Bell className="w-5 h-5" />
              <span className="text-sm">Notificaciones</span>
              <span className="ml-auto text-xs px-2 py-0.5 rounded-full" style={{ background: "#7C78C8", color: "white" }}>3</span>
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-white/50 hover:text-white hover:bg-white/5">
              <Settings className="w-5 h-5" />
              <span className="text-sm">Configuración</span>
            </button>
          </div>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-white/10">
          <button
            onClick={() => navigate("/")}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-white/40 hover:text-white hover:bg-white/5"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm">Cerrar sesión</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="bg-white border-b border-[#E8E7F8] px-6 py-4 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden text-[#0D0B2B]/60"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-[#0D0B2B]" style={{ fontSize: "1.1rem", fontWeight: 700 }}>{title}</h1>
              <p className="text-[#0D0B2B]/40 text-xs">
                Viernes, 17 de Abril 2026
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-xl hover:bg-[#F8F7FF] transition-all">
              <Bell className="w-5 h-5 text-[#0D0B2B]/60" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ background: "#E96FA4" }} />
            </button>
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs text-white" style={{ background: "linear-gradient(135deg, #7C78C8, #A8A5E0)" }}>
              MG
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
