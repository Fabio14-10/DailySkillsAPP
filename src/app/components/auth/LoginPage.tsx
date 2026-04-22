import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Calendar, Eye, EyeOff, ArrowLeft, Shield } from "lucide-react";

export function LoginPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen flex" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Left Panel */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12"
        style={{ background: "linear-gradient(160deg, #0D0B2B 0%, #1a1752 50%, #7C78C8 100%)" }}
      >
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-white/60 hover:text-white transition-colors w-fit"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Volver al inicio</span>
        </button>

        <div>
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "rgba(255,255,255,0.15)" }}>
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-white" style={{ fontFamily: "Georgia, serif", fontSize: "1.25rem", letterSpacing: "0.05em" }}>
                DAILY SKILLS
              </p>
              <p className="text-white/40 text-xs tracking-widest uppercase">A New Order in Your Life!</p>
            </div>
          </div>

          <h2 className="text-white mb-4" style={{ fontSize: "2.5rem", fontFamily: "Georgia, serif", fontWeight: 700, lineHeight: 1.2 }}>
            Bienvenido de vuelta
          </h2>
          <p className="text-white/60 leading-relaxed mb-10">
            Tu familiar te espera. Accede para ver su resumen del día y mantener esa tranquilidad que mereces.
          </p>

          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: Shield, label: "Seguridad", value: "Datos cifrados" },
              { icon: Calendar, label: "Rutinas", value: "Sincronizadas" },
              { icon: Shield, label: "Alertas", value: "Tiempo real" },
            ].map((item, i) => (
              <div key={i} className="p-4 rounded-2xl" style={{ background: "rgba(255,255,255,0.08)" }}>
                <item.icon className="w-5 h-5 text-[#A8A5E0] mb-2" />
                <p className="text-white/50 text-xs">{item.label}</p>
                <p className="text-white text-xs font-semibold mt-1">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-white/30 text-xs">© 2026 Daily Skills App</p>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden flex items-center justify-between mb-8">
            <button onClick={() => navigate("/")} className="flex items-center gap-2 text-[#7C78C8]">
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm">Inicio</span>
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #7C78C8, #A8A5E0)" }}>
                <Calendar className="w-4 h-4 text-white" />
              </div>
              <span className="text-[#0D0B2B]" style={{ fontFamily: "Georgia, serif" }}>DAILY SKILLS</span>
            </div>
          </div>

          <h1 className="text-[#0D0B2B] mb-2" style={{ fontSize: "2rem", fontFamily: "Georgia, serif", fontWeight: 700 }}>
            Iniciar sesión
          </h1>
          <p className="text-[#0D0B2B]/50 mb-8 text-sm">
            ¿No tienes cuenta?{" "}
            <button onClick={() => navigate("/register")} className="underline" style={{ color: "#7C78C8" }}>
              Regístrate gratis
            </button>
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[#0D0B2B] mb-2 text-sm font-medium">Correo electrónico</label>
              <input
                type="email"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                placeholder="tu@correo.com"
                className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all"
                style={{
                  borderColor: "#E8E7F8",
                  background: "#F8F7FF",
                  color: "#0D0B2B",
                }}
                onFocus={e => (e.target.style.borderColor = "#7C78C8")}
                onBlur={e => (e.target.style.borderColor = "#E8E7F8")}
              />
            </div>

            <div>
              <label className="block text-[#0D0B2B] mb-2 text-sm font-medium">Contraseña</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all pr-12"
                  style={{
                    borderColor: "#E8E7F8",
                    background: "#F8F7FF",
                    color: "#0D0B2B",
                  }}
                  onFocus={e => (e.target.style.borderColor = "#7C78C8")}
                  onBlur={e => (e.target.style.borderColor = "#E8E7F8")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#7C78C8]/60"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <div className="flex justify-end mt-2">
                <button type="button" className="text-xs" style={{ color: "#7C78C8" }}>
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
            </div>

            {/* Profile type selector */}
            <div>
              <label className="block text-[#0D0B2B] mb-2 text-sm font-medium">Ingreso como</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Familiar", emoji: "👨‍👩‍👧", path: "/dashboard" },
                  { label: "Paciente", emoji: "👴", path: "/patient" },
                  { label: "Cuidador", emoji: "👩‍⚕️", path: "/family" },
                ].map((role) => (
                  <button
                    key={role.label}
                    type="button"
                    onClick={() => navigate(role.path)}
                    className="p-3 rounded-xl border text-center text-sm transition-all hover:border-[#7C78C8] hover:bg-[#EEEDF9]"
                    style={{ borderColor: "#E8E7F8" }}
                  >
                    <div className="text-xl mb-1">{role.emoji}</div>
                    <div className="text-[#0D0B2B]" style={{ fontSize: "0.75rem" }}>{role.label}</div>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 text-white rounded-xl transition-all hover:opacity-90 disabled:opacity-60 flex items-center justify-center gap-2"
              style={{ background: "linear-gradient(135deg, #7C78C8, #5B57B8)", fontSize: "1rem", fontWeight: 600 }}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Ingresando...
                </>
              ) : (
                "Iniciar sesión"
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-[#0D0B2B]/30 text-xs">
              Al iniciar sesión aceptas nuestros{" "}
              <span className="underline cursor-pointer" style={{ color: "#7C78C8" }}>Términos</span> y{" "}
              <span className="underline cursor-pointer" style={{ color: "#7C78C8" }}>Política de Privacidad</span>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
