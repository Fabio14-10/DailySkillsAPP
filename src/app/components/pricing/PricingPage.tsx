import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { CheckCircle, ArrowLeft, Calendar, Zap, Star, Shield, Building2 } from "lucide-react";

const plans = [
  {
    id: "starter",
    name: "Starter",
    emoji: "🌱",
    price: "$9.99",
    period: "/mes",
    desc: "Perfecto para familias que empiezan",
    color: "#52C4A0",
    bg: "#F0FBF8",
    features: [
      "1 paciente/usuario",
      "Recordatorios diarios básicos",
      "Panel familiar básico",
      "App móvil y web",
      "Historial de 30 días",
      "Soporte por email",
    ],
    missing: ["Monitoreo en tiempo real", "Reportes clínicos", "API de integración"],
    cta: "Comenzar gratis 14 días",
  },
  {
    id: "family",
    name: "Family",
    emoji: "💜",
    price: "$19.99",
    period: "/mes",
    desc: "La opción más completa para familias",
    color: "#7C78C8",
    bg: "linear-gradient(160deg, #0D0B2B, #1a1752)",
    popular: true,
    features: [
      "Hasta 3 pacientes",
      "Recordatorios inteligentes avanzados",
      "Monitoreo en tiempo real",
      "Alertas prioritarias SMS/Email",
      "Panel familiar completo",
      "Historial ilimitado",
      "Reportes semanales",
      "Soporte prioritario 24/7",
    ],
    missing: ["API de integración", "Reportes clínicos PDF"],
    cta: "Comenzar gratis 14 días",
  },
  {
    id: "professional",
    name: "Professional",
    emoji: "👩‍⚕️",
    price: "$34.99",
    period: "/mes",
    desc: "Para cuidadores y profesionales de salud",
    color: "#F4A535",
    bg: "#FFF8EE",
    features: [
      "Hasta 10 pacientes",
      "Todo en Family",
      "Reportes clínicos en PDF",
      "Integración con calendario médico",
      "Dashboard profesional",
      "Comunicación directa con familias",
      "Soporte dedicado",
    ],
    missing: ["API de integración completa"],
    cta: "Comenzar gratis 14 días",
  },
  {
    id: "institutional",
    name: "Institucional",
    emoji: "🏥",
    price: "Consultar",
    period: "",
    desc: "Para centros geriátricos, clínicas y fundaciones",
    color: "#E96FA4",
    bg: "#FFF0F7",
    features: [
      "Pacientes ilimitados",
      "Todo en Professional",
      "API de integración completa",
      "Panel administrativo institucional",
      "Reportes regulatorios",
      "Configuración personalizada",
      "Gerente de cuenta dedicado",
      "SLA garantizado 99.9%",
    ],
    missing: [],
    cta: "Contactar ventas",
  },
];

const faqs = [
  { q: "¿Puedo cambiar de plan en cualquier momento?", a: "Sí, puedes actualizar o degradar tu plan en cualquier momento desde la configuración de tu cuenta. Los cambios se aplican al siguiente período de facturación." },
  { q: "¿Qué pasa después del período de prueba gratuita?", a: "Al terminar los 14 días gratuitos, se te pedirá que elijas un plan de pago para continuar. No se hace ningún cobro automático." },
  { q: "¿Mis datos están seguros?", a: "Absolutamente. Usamos cifrado de extremo a extremo y cumplimos con las normativas de protección de datos. La privacidad de tu familiar es nuestra prioridad." },
  { q: "¿DAILY funciona en tablets y móviles?", a: "Sí, DAILY está optimizado para funcionar en computadoras, tablets y teléfonos móviles con iOS y Android." },
  { q: "¿Puedo agregar a varios familiares o cuidadores?", a: "Sí, puedes invitar a múltiples miembros de la familia para que accedan al panel de monitoreo. El paciente tiene vista simplificada y los familiares tienen vista completa." },
];

export function PricingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Nav */}
      <nav className="border-b border-[#E8E7F8] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #7C78C8, #A8A5E0)" }}>
            <Calendar className="w-5 h-5 text-white" />
          </div>
          <span className="text-[#0D0B2B]" style={{ fontFamily: "Georgia, serif", fontWeight: 700 }}>DAILY SKILLS</span>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => navigate("/")} className="flex items-center gap-2 text-[#7C78C8] text-sm">
            <ArrowLeft className="w-4 h-4" /> Inicio
          </button>
          <button onClick={() => navigate("/register")} className="px-5 py-2 text-white rounded-full text-sm" style={{ background: "linear-gradient(135deg, #7C78C8, #5B57B8)" }}>
            Comenzar gratis
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-16 px-6 text-center" style={{ background: "linear-gradient(160deg, #FFFFFF, #F0EFFD)" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm" style={{ background: "#EEEDF9", color: "#7C78C8" }}>
            <Zap className="w-4 h-4" /> 14 días gratis en todos los planes
          </div>
          <h1 className="text-[#0D0B2B] mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontFamily: "Georgia, serif", fontWeight: 700 }}>
            Planes que se adaptan a tu familia
          </h1>
          <p className="text-[#0D0B2B]/50 max-w-xl mx-auto" style={{ fontSize: "1.1rem" }}>
            Desde familias individuales hasta instituciones de salud. Sin costos ocultos, cancela cuando quieras.
          </p>
        </motion.div>
      </section>

      {/* Plans */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-3xl p-6 relative flex flex-col"
              style={{
                background: plan.popular ? plan.bg as string : "white",
                border: plan.popular ? "none" : "1px solid #E8E7F8",
                boxShadow: plan.popular ? "0 20px 60px rgba(124,120,200,0.3)" : "none",
              }}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 px-4 py-1.5 rounded-full text-xs text-white" style={{ background: "#7C78C8" }}>
                  <Star className="w-3 h-3 fill-white" /> Más popular
                </div>
              )}

              <div className="mb-5">
                <div className="text-3xl mb-3">{plan.emoji}</div>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: plan.popular ? "white" : "#0D0B2B" }}>{plan.name}</h3>
                <p style={{ fontSize: "0.8rem", color: plan.popular ? "rgba(255,255,255,0.5)" : "#0D0B2B80", marginTop: "2px" }}>{plan.desc}</p>
              </div>

              <div className="mb-5">
                <span style={{ fontSize: "2rem", fontWeight: 700, color: plan.popular ? "white" : "#0D0B2B" }}>{plan.price}</span>
                <span style={{ color: plan.popular ? "rgba(255,255,255,0.5)" : "#0D0B2B50", fontSize: "0.9rem" }}>{plan.period}</span>
              </div>

              <ul className="space-y-2.5 flex-1 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: plan.popular ? "#A8A5E0" : plan.color }} />
                    <span style={{ fontSize: "0.8rem", color: plan.popular ? "rgba(255,255,255,0.7)" : "#0D0B2B80" }}>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => navigate("/register")}
                className="w-full py-3 rounded-xl text-sm transition-all hover:opacity-90"
                style={{
                  background: plan.popular ? "rgba(255,255,255,0.15)" : `linear-gradient(135deg, ${plan.color}, ${plan.color}CC)`,
                  color: plan.popular ? "white" : "white",
                  border: plan.popular ? "1px solid rgba(255,255,255,0.2)" : "none",
                  fontWeight: 600,
                }}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust badges */}
      <section className="py-12 px-6" style={{ background: "#F8F7FF" }}>
        <div className="max-w-4xl mx-auto text-center mb-10">
          <h2 className="text-[#0D0B2B]" style={{ fontSize: "1.5rem", fontFamily: "Georgia, serif", fontWeight: 700 }}>
            Todos los planes incluyen
          </h2>
        </div>
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Shield, label: "Cifrado de datos", desc: "Información protegida" },
            { icon: Zap, label: "99.9% uptime", desc: "Disponibilidad garantizada" },
            { icon: Star, label: "Sin contratos", desc: "Cancela cuando quieras" },
            { icon: Building2, label: "Cumplimiento GDPR", desc: "Privacidad garantizada" },
          ].map((badge, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 text-center">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background: "#EEEDF9" }}>
                <badge.icon className="w-5 h-5" style={{ color: "#7C78C8" }} />
              </div>
              <p className="text-[#0D0B2B] text-sm" style={{ fontWeight: 600 }}>{badge.label}</p>
              <p className="text-[#0D0B2B]/40 text-xs">{badge.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-[#0D0B2B] text-center mb-10" style={{ fontSize: "1.75rem", fontFamily: "Georgia, serif", fontWeight: 700 }}>
            Preguntas frecuentes
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-5 border border-[#E8E7F8]"
              >
                <h3 className="text-[#0D0B2B] mb-2" style={{ fontWeight: 600, fontSize: "0.95rem" }}>{faq.q}</h3>
                <p className="text-[#0D0B2B]/55 text-sm leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA bottom */}
      <section className="py-16 px-6" style={{ background: "linear-gradient(135deg, #7C78C8, #5B57B8, #0D0B2B)" }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-white mb-4" style={{ fontSize: "2rem", fontFamily: "Georgia, serif", fontWeight: 700 }}>
            ¿Listo para comenzar?
          </h2>
          <p className="text-white/60 mb-8">14 días gratis. Sin tarjeta. Sin compromisos.</p>
          <button
            onClick={() => navigate("/register")}
            className="px-10 py-4 bg-white rounded-full transition-all hover:shadow-lg"
            style={{ color: "#7C78C8", fontWeight: 700, fontSize: "1rem" }}
          >
            Crear cuenta gratuita →
          </button>
        </div>
      </section>

      {/* Footer mini */}
      <footer className="py-8 px-6 text-center" style={{ background: "#0D0B2B" }}>
        <p className="text-white/30 text-sm">© 2026 Daily Skills App · Hecho con 💜 para familias que cuidan</p>
      </footer>
    </div>
  );
}
