import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Calendar, Eye, EyeOff, ArrowLeft, CheckCircle } from "lucide-react";

const plans = [
  { id: "basic", name: "Básico", price: "$9.99/mes", features: ["1 paciente", "Recordatorios básicos", "Panel familiar"] },
  { id: "plus", name: "Plus", price: "$19.99/mes", features: ["3 pacientes", "Recordatorios avanzados", "Monitoreo en tiempo real", "Alertas prioritarias"], popular: true },
  { id: "pro", name: "Institucional", price: "$49.99/mes", features: ["Pacientes ilimitados", "Todo en Plus", "Reportes clínicos", "API de integración"] },
];

export function RegisterPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("plus");
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "familiar" });

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Header */}
      <div className="border-b border-[#E8E7F8] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #7C78C8, #A8A5E0)" }}>
            <Calendar className="w-5 h-5 text-white" />
          </div>
          <span className="text-[#0D0B2B]" style={{ fontFamily: "Georgia, serif", fontWeight: 700 }}>DAILY SKILLS</span>
        </div>
        <button onClick={() => navigate("/")} className="flex items-center gap-2 text-[#7C78C8] text-sm">
          <ArrowLeft className="w-4 h-4" /> Volver
        </button>
      </div>

      {/* Progress */}
      <div className="px-6 pt-8 pb-4 max-w-2xl mx-auto w-full">
        <div className="flex items-center gap-3">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-3 flex-1">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0"
                style={{
                  background: s <= step ? "linear-gradient(135deg, #7C78C8, #5B57B8)" : "#F0EFFD",
                  color: s <= step ? "white" : "#7C78C8",
                }}
              >
                {s < step ? <CheckCircle className="w-4 h-4" /> : s}
              </div>
              <div className="text-xs text-[#0D0B2B]/50">
                {["Tu cuenta", "Tu rol", "Tu plan"][s - 1]}
              </div>
              {s < 3 && <div className="h-px flex-1" style={{ background: s < step ? "#7C78C8" : "#E8E7F8" }} />}
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-start justify-center px-6 py-8">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="w-full max-w-2xl"
        >
          {step === 1 && (
            <div>
              <h1 className="text-[#0D0B2B] mb-2" style={{ fontSize: "1.75rem", fontFamily: "Georgia, serif", fontWeight: 700 }}>
                Crea tu cuenta gratuita
              </h1>
              <p className="text-[#0D0B2B]/50 mb-8 text-sm">14 días gratis. Sin tarjeta de crédito requerida.</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-[#0D0B2B] mb-2 text-sm font-medium">Nombre completo</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="Tu nombre y apellido"
                    className="w-full px-4 py-3 rounded-xl border text-sm outline-none"
                    style={{ borderColor: "#E8E7F8", background: "#F8F7FF", color: "#0D0B2B" }}
                  />
                </div>
                <div>
                  <label className="block text-[#0D0B2B] mb-2 text-sm font-medium">Correo electrónico</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="tu@correo.com"
                    className="w-full px-4 py-3 rounded-xl border text-sm outline-none"
                    style={{ borderColor: "#E8E7F8", background: "#F8F7FF", color: "#0D0B2B" }}
                  />
                </div>
                <div>
                  <label className="block text-[#0D0B2B] mb-2 text-sm font-medium">Contraseña</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={form.password}
                      onChange={e => setForm({ ...form, password: e.target.value })}
                      placeholder="Mínimo 8 caracteres"
                      className="w-full px-4 py-3 rounded-xl border text-sm outline-none pr-12"
                      style={{ borderColor: "#E8E7F8", background: "#F8F7FF", color: "#0D0B2B" }}
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#7C78C8]/60">
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h1 className="text-[#0D0B2B] mb-2" style={{ fontSize: "1.75rem", fontFamily: "Georgia, serif", fontWeight: 700 }}>
                ¿Cuál es tu rol principal?
              </h1>
              <p className="text-[#0D0B2B]/50 mb-8 text-sm">Personalizamos tu experiencia según tu relación con el paciente.</p>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { id: "familiar", emoji: "👨‍👩‍👧", title: "Familiar / Cuidador", desc: "Quiero monitorear y apoyar a un ser querido con dificultades de memoria." },
                  { id: "paciente", emoji: "👴", title: "Paciente / Usuario", desc: "Quiero organizar mi día a día y recibir recordatorios personalizados." },
                  { id: "profesional", emoji: "👩‍⚕️", title: "Profesional de salud", desc: "Soy cuidador, médico o terapeuta que gestiona múltiples pacientes." },
                  { id: "institucion", emoji: "🏥", title: "Institución", desc: "Centro geriátrico, clínica o empresa de cuidado domiciliario." },
                ].map((role) => (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setForm({ ...form, role: role.id })}
                    className="p-5 rounded-2xl border-2 text-left transition-all"
                    style={{
                      borderColor: form.role === role.id ? "#7C78C8" : "#E8E7F8",
                      background: form.role === role.id ? "#EEEDF9" : "white",
                    }}
                  >
                    <div className="text-3xl mb-3">{role.emoji}</div>
                    <h3 className="text-[#0D0B2B] mb-1" style={{ fontSize: "0.95rem", fontWeight: 600 }}>{role.title}</h3>
                    <p className="text-[#0D0B2B]/50 text-sm leading-relaxed">{role.desc}</p>
                    {form.role === role.id && (
                      <div className="mt-3 flex items-center gap-1 text-xs" style={{ color: "#7C78C8" }}>
                        <CheckCircle className="w-3 h-3" /> Seleccionado
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h1 className="text-[#0D0B2B] mb-2" style={{ fontSize: "1.75rem", fontFamily: "Georgia, serif", fontWeight: 700 }}>
                Elige tu plan
              </h1>
              <p className="text-[#0D0B2B]/50 mb-8 text-sm">14 días gratis en cualquier plan. Cancela cuando quieras.</p>
              <div className="grid md:grid-cols-3 gap-4">
                {plans.map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlan(plan.id)}
                    className="p-5 rounded-2xl border-2 text-left relative transition-all"
                    style={{
                      borderColor: selectedPlan === plan.id ? "#7C78C8" : "#E8E7F8",
                      background: selectedPlan === plan.id ? "#EEEDF9" : "white",
                    }}
                  >
                    {plan.popular && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs px-3 py-1 rounded-full text-white" style={{ background: "#7C78C8" }}>
                        Más popular
                      </span>
                    )}
                    <h3 className="text-[#0D0B2B] mb-1" style={{ fontWeight: 700 }}>{plan.name}</h3>
                    <p className="mb-4" style={{ color: "#7C78C8", fontWeight: 700 }}>{plan.price}</p>
                    <ul className="space-y-2">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-xs text-[#0D0B2B]/60">
                          <CheckCircle className="w-3 h-3 mt-0.5 flex-shrink-0" style={{ color: "#7C78C8" }} />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex items-center justify-between">
            {step > 1 && (
              <button onClick={() => setStep(step - 1)} className="flex items-center gap-2 text-[#7C78C8] text-sm">
                <ArrowLeft className="w-4 h-4" /> Atrás
              </button>
            )}
            <button
              onClick={handleNext}
              className="ml-auto px-8 py-3 text-white rounded-full transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #7C78C8, #5B57B8)", fontWeight: 600 }}
            >
              {step < 3 ? "Continuar →" : "Crear cuenta y comenzar 🎉"}
            </button>
          </div>

          {step === 1 && (
            <p className="text-center text-[#0D0B2B]/40 mt-4 text-xs">
              ¿Ya tienes cuenta?{" "}
              <button onClick={() => navigate("/login")} className="underline" style={{ color: "#7C78C8" }}>Inicia sesión</button>
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}
