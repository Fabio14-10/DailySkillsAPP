import { useNavigate } from "react-router";
import { motion } from "motion/react";
import {
  Shield, Heart, Smile, Bell, Users, Calendar, ArrowRight,
  CheckCircle, Star, ChevronDown, Menu, X, Brain, Clock,
  Activity, MessageCircle, Zap
} from "lucide-react";
import { useState } from "react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

const elderlyImg = "https://images.unsplash.com/photo-1758874960735-16f7b37aae4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGRlcmx5JTIwd29tYW4lMjBzbWlsaW5nJTIwZmFtaWx5JTIwY2FyZSUyMGhvbWV8ZW58MXx8fHwxNzc2NDU0NDk5fDA&ixlib=rb-4.1.0&q=80&w=1080";
const caregiverImg = "https://images.unsplash.com/photo-1653656091464-126a54e78698?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJlZ2l2ZXIlMjBlbGRlcmx5JTIwcGVyc29uJTIwZGFpbHklMjByb3V0aW5lfGVufDF8fHx8MTc3NjQ1NDUwMHww&ixlib=rb-4.1.0&q=80&w=1080";
const familyImg = "https://images.unsplash.com/photo-1758612896702-2340a9556360?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBjb25uZWN0aW9uJTIwZGlnaXRhbCUyMHRhYmxldCUyMHNlbmlvcnxlbnwxfHx8fDE3NzY0NTQ1MDB8MA&ixlib=rb-4.1.0&q=80&w=1080";
const morningImg = "https://images.unsplash.com/photo-1771011521821-e3d984f30522?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3JuaW5nJTIwcm91dGluZSUyMGhlYWx0aHklMjBsaWZlc3R5bGUlMjBjYWxtfGVufDF8fHx8MTc3NjQ1NDUwMHww&ixlib=rb-4.1.0&q=80&w=1080";

const features = [
  {
    icon: Shield,
    title: "Seguridad Preventiva",
    desc: "Recordatorios inteligentes que previenen situaciones críticas: medicación, alimentación y citas médicas.",
    color: "#7C78C8",
  },
  {
    icon: Heart,
    title: "Acompañamiento 24/7",
    desc: "Tu familiar nunca está solo. DAILY actúa como un cuidador digital complementario siempre presente.",
    color: "#E96FA4",
  },
  {
    icon: Smile,
    title: "Tranquilidad Familiar",
    desc: "Monitoreo en tiempo real para que los cuidadores conserven paz mental y equilibrio personal.",
    color: "#52C4A0",
  },
  {
    icon: Bell,
    title: "Recordatorios Personalizados",
    desc: "Rutinas adaptadas al ritmo de vida de cada usuario con notificaciones inteligentes y amigables.",
    color: "#F4A535",
  },
  {
    icon: Users,
    title: "Ecosistema Multiactor",
    desc: "Conecta al paciente, familiares, cuidadores e instituciones en una sola plataforma colaborativa.",
    color: "#7C78C8",
  },
  {
    icon: Activity,
    title: "Monitoreo Continuo",
    desc: "Seguimiento detallado de actividades completadas, adherencia a medicamentos y bienestar general.",
    color: "#52C4A0",
  },
];

const steps = [
  { number: "01", title: "Crea el perfil", desc: "Registra a tu familiar con sus rutinas, medicamentos y necesidades específicas.", icon: Brain },
  { number: "02", title: "Diseña las rutinas", desc: "Configura actividades diarias personalizadas: mañana, tarde y noche.", icon: Calendar },
  { number: "03", title: "Monitorea en tiempo real", desc: "Recibe notificaciones cuando se completan o se saltan actividades importantes.", icon: Clock },
  { number: "04", title: "Mantén la conexión", desc: "Familia y cuidadores conectados, siempre informados y tranquilos.", icon: MessageCircle },
];

const testimonials = [
  {
    name: "María González",
    role: "Hija de paciente con Alzheimer",
    text: "DAILY cambió nuestra vida. Ahora puedo trabajar tranquila sabiendo que mamá tiene sus recordatorios y yo recibo alertas si algo falla.",
    avatar: "MG",
    rating: 5,
  },
  {
    name: "Dr. Carlos Rendón",
    role: "Médico Geriatra - Centro de Salud Norte",
    text: "La adherencia al tratamiento de mis pacientes mejoró notablemente desde que empezaron a usar DAILY. Es una herramienta extraordinaria.",
    avatar: "CR",
    rating: 5,
  },
  {
    name: "Patricia Molina",
    role: "Cuidadora profesional",
    text: "Manejo a 5 pacientes con DAILY. Me permite organizar cada rutina individualmente y el panel familiar genera mucha confianza.",
    avatar: "PM",
    rating: 5,
  },
];

const stats = [
  { value: "98%", label: "Adherencia a rutinas" },
  { value: "3x", label: "Menos olvidos críticos" },
  { value: "10K+", label: "Familias conectadas" },
  { value: "4.9★", label: "Satisfacción promedio" },
];

export function LandingPage() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E8E7F8]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #7C78C8, #A8A5E0)" }}>
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-[#0D0B2B]" style={{ fontFamily: "Georgia, serif", letterSpacing: "0.05em" }}>
                <strong>DAILY</strong> SKILLS
              </span>
              <p className="text-[10px] text-[#7C78C8] tracking-widest uppercase -mt-1">A New Order in Your Life!</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {["Funcionalidades", "Cómo funciona", "Testimonios", "Precios"].map((item) => (
              <button
                key={item}
                onClick={() => item === "Precios" && navigate("/pricing")}
                className="text-[#0D0B2B]/70 hover:text-[#7C78C8] transition-colors text-sm"
              >
                {item}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => navigate("/login")}
              className="px-5 py-2 text-[#7C78C8] border border-[#7C78C8] rounded-full text-sm hover:bg-[#EEEDF9] transition-all"
            >
              Iniciar sesión
            </button>
            <button
              onClick={() => navigate("/register")}
              className="px-5 py-2 text-white rounded-full text-sm transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #7C78C8, #5B57B8)" }}
            >
              Comenzar gratis
            </button>
          </div>

          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="w-6 h-6 text-[#0D0B2B]" /> : <Menu className="w-6 h-6 text-[#0D0B2B]" />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-white border-t border-[#E8E7F8] px-6 py-4 space-y-3">
            {["Funcionalidades", "Cómo funciona", "Testimonios", "Precios"].map((item) => (
              <button key={item} className="block w-full text-left py-2 text-[#0D0B2B]/70 hover:text-[#7C78C8]">{item}</button>
            ))}
            <div className="flex flex-col gap-2 pt-2">
              <button onClick={() => navigate("/login")} className="py-2 text-[#7C78C8] border border-[#7C78C8] rounded-full text-sm">Iniciar sesión</button>
              <button onClick={() => navigate("/register")} className="py-2 text-white rounded-full text-sm" style={{ background: "linear-gradient(135deg, #7C78C8, #5B57B8)" }}>Comenzar gratis</button>
            </div>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="pt-32 pb-20 px-6" style={{ background: "linear-gradient(160deg, #FFFFFF 0%, #F0EFFD 40%, #E8E7F8 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm mb-6" style={{ background: "#EEEDF9", color: "#7C78C8" }}>
                <Zap className="w-4 h-4" />
                <span>Plataforma SaaS para el cuidado cognitivo</span>
              </div>

              <h1 className="text-[#0D0B2B] mb-6" style={{ fontSize: "clamp(2.5rem, 5vw, 3.75rem)", fontFamily: "Georgia, serif", fontWeight: 700, lineHeight: 1.15 }}>
                Un nuevo orden
                <br />
                <span style={{ color: "#7C78C8" }}>en tu vida diaria</span>
              </h1>

              <p className="text-[#0D0B2B]/60 mb-8 max-w-lg" style={{ fontSize: "1.125rem", lineHeight: 1.7 }}>
                DAILY transforma el cuidado familiar en una experiencia basada en{" "}
                <strong style={{ color: "#7C78C8" }}>seguridad</strong>,{" "}
                <strong style={{ color: "#E96FA4" }}>acompañamiento</strong> y{" "}
                <strong style={{ color: "#52C4A0" }}>tranquilidad</strong>.
                Diseñada especialmente para personas con Alzheimer y deterioro cognitivo.
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                <button
                  onClick={() => navigate("/register")}
                  className="flex items-center gap-2 px-8 py-4 text-white rounded-full transition-all hover:opacity-90 hover:shadow-lg"
                  style={{ background: "linear-gradient(135deg, #7C78C8, #5B57B8)", fontSize: "1rem" }}
                >
                  Comenzar gratis
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => navigate("/dashboard")}
                  className="flex items-center gap-2 px-8 py-4 rounded-full border-2 transition-all hover:bg-[#EEEDF9]"
                  style={{ borderColor: "#7C78C8", color: "#7C78C8", fontSize: "1rem" }}
                >
                  Ver demo
                </button>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex -space-x-2">
                  {["MG", "CR", "PM", "AJ"].map((initials, i) => (
                    <div
                      key={i}
                      className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-xs text-white"
                      style={{ background: ["#7C78C8", "#E96FA4", "#52C4A0", "#F4A535"][i] }}
                    >
                      {initials}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-[#F4A535] text-[#F4A535]" />)}
                  </div>
                  <p className="text-[#0D0B2B]/50" style={{ fontSize: "0.8rem" }}>+10,000 familias confían en DAILY</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl" style={{ height: "480px" }}>
                <ImageWithFallback
                  src={elderlyImg}
                  alt="Adulto mayor feliz con tecnología"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(13,11,43,0.4) 0%, transparent 60%)" }} />
              </div>

              {/* Floating card 1 */}
              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-8 top-12 bg-white rounded-2xl p-4 shadow-xl flex items-center gap-3"
                style={{ minWidth: "200px" }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "#EEEDF9" }}>
                  <Bell className="w-5 h-5" style={{ color: "#7C78C8" }} />
                </div>
                <div>
                  <p className="text-[#0D0B2B] text-sm font-semibold">Medicación</p>
                  <p className="text-[#7C78C8] text-xs">✓ Completada a las 8:00 AM</p>
                </div>
              </motion.div>

              {/* Floating card 2 */}
              <motion.div
                animate={{ y: [6, -6, 6] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-6 bottom-20 bg-white rounded-2xl p-4 shadow-xl"
                style={{ minWidth: "180px" }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-green-400"></div>
                  <span className="text-xs text-[#0D0B2B]/60">Actividad hoy</span>
                </div>
                <div className="space-y-1">
                  {["Desayuno", "Ejercicio", "Medicación"].map((act) => (
                    <div key={act} className="flex items-center gap-2">
                      <CheckCircle className="w-3 h-3 text-green-500" />
                      <span className="text-xs text-[#0D0B2B]">{act}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-14 px-6" style={{ background: "#0D0B2B" }}>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <p style={{ fontSize: "2.5rem", fontWeight: 700, color: "#A8A5E0", lineHeight: 1 }}>{stat.value}</p>
              <p className="text-white/50 mt-2 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm tracking-widest uppercase" style={{ color: "#7C78C8" }}>Funcionalidades</span>
            <h2 className="text-[#0D0B2B] mt-3" style={{ fontSize: "clamp(2rem, 3.5vw, 2.75rem)", fontFamily: "Georgia, serif", fontWeight: 700 }}>
              Todo lo que tu familia necesita
            </h2>
            <p className="text-[#0D0B2B]/50 mt-4 max-w-xl mx-auto">
              Una plataforma diseñada desde la empatía, construida con tecnología y entregada con amor.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl border border-[#E8E7F8] hover:shadow-lg transition-all cursor-default group"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                  style={{ background: f.color + "15" }}
                >
                  <f.icon className="w-6 h-6" style={{ color: f.color }} />
                </div>
                <h3 className="text-[#0D0B2B] mb-2" style={{ fontSize: "1.1rem", fontWeight: 600 }}>{f.title}</h3>
                <p className="text-[#0D0B2B]/55 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 px-6" style={{ background: "#F8F7FF" }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm tracking-widest uppercase" style={{ color: "#7C78C8" }}>Cómo funciona</span>
            <h2 className="text-[#0D0B2B] mt-3" style={{ fontSize: "clamp(2rem, 3.5vw, 2.75rem)", fontFamily: "Georgia, serif", fontWeight: 700 }}>
              Tan simple como respirar
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.15 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="relative inline-block mb-6">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto"
                    style={{ background: "linear-gradient(135deg, #7C78C8, #A8A5E0)" }}
                  >
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                  <span
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full text-xs flex items-center justify-center text-white"
                    style={{ background: "#0D0B2B", fontSize: "0.65rem", fontWeight: 700 }}
                  >
                    {step.number}
                  </span>
                </div>
                <h3 className="text-[#0D0B2B] mb-2" style={{ fontWeight: 600 }}>{step.title}</h3>
                <p className="text-[#0D0B2B]/55 text-sm leading-relaxed">{step.desc}</p>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute" style={{ top: "2rem" }}>
                    <ArrowRight className="w-4 h-4 text-[#7C78C8]/40" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Screenshot section */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-[#0D0B2B] mb-4" style={{ fontSize: "1.75rem", fontFamily: "Georgia, serif", fontWeight: 700 }}>
                Vista del cuidador: control total desde cualquier lugar
              </h3>
              <p className="text-[#0D0B2B]/55 mb-6 leading-relaxed">
                El panel familiar te muestra en tiempo real qué actividades completó tu ser querido,
                cuándo tomó su medicación y te alerta si algo importante no ocurrió.
              </p>
              <ul className="space-y-3">
                {["Resumen diario de actividades completadas", "Alertas de medicación y citas", "Historial semanal y mensual", "Comunicación directa con el paciente"].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: "#7C78C8" }} />
                    <span className="text-[#0D0B2B]/70 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => navigate("/dashboard")}
                className="mt-8 flex items-center gap-2 px-6 py-3 text-white rounded-full transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #7C78C8, #5B57B8)" }}
              >
                Ver el dashboard completo <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl" style={{ height: "400px" }}>
              <ImageWithFallback src={familyImg} alt="Panel familiar" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* VALORES / PILLARS */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                word: "Seguridad",
                icon: Shield,
                color: "#7C78C8",
                bg: "#EEEDF9",
                desc: "Reducimos los riesgos del olvido. DAILY convierte la incertidumbre en protección preventiva, manteniendo a tu familiar protegido incluso cuando no puedes estar presente.",
              },
              {
                word: "Acompañamiento",
                icon: Heart,
                color: "#E96FA4",
                bg: "#FFF0F7",
                desc: "DAILY actúa como un cuidador digital complementario. El usuario no se siente solo y tú sientes que alguien está ayudando activamente cada momento del día.",
              },
              {
                word: "Tranquilidad",
                icon: Smile,
                color: "#52C4A0",
                bg: "#F0FBF8",
                desc: "DAILY no solo organiza rutinas, devuelve paz mental. Continúa con tu vida sabiendo que tu ser querido está guiado, protegido y acompañado.",
              },
            ].map((pillar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl text-center"
                style={{ background: pillar.bg }}
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
                  style={{ background: pillar.color }}
                >
                  <pillar.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-4" style={{ fontSize: "1.5rem", fontFamily: "Georgia, serif", fontWeight: 700, color: pillar.color }}>
                  {pillar.word}
                </h3>
                <p className="text-[#0D0B2B]/60 leading-relaxed text-sm">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 px-6" style={{ background: "linear-gradient(135deg, #0D0B2B, #1a1752)" }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm tracking-widest uppercase" style={{ color: "#A8A5E0" }}>Testimonios</span>
            <h2 className="text-white mt-3" style={{ fontSize: "clamp(2rem, 3.5vw, 2.75rem)", fontFamily: "Georgia, serif", fontWeight: 700 }}>
              Familias que ya confían en DAILY
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl"
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(168,165,224,0.2)" }}
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, s) => (
                    <Star key={s} className="w-4 h-4 fill-[#F4A535] text-[#F4A535]" />
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm text-white"
                    style={{ background: "linear-gradient(135deg, #7C78C8, #A8A5E0)" }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{t.name}</p>
                    <p className="text-white/40 text-xs">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CAREGIVERS IMAGE */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="rounded-3xl overflow-hidden shadow-xl" style={{ height: "420px" }}>
            <ImageWithFallback src={caregiverImg} alt="Cuidador profesional" className="w-full h-full object-cover" />
          </div>
          <div>
            <span className="text-sm tracking-widest uppercase" style={{ color: "#7C78C8" }}>Para profesionales</span>
            <h2 className="text-[#0D0B2B] mt-3 mb-6" style={{ fontSize: "2rem", fontFamily: "Georgia, serif", fontWeight: 700 }}>
              Diseñado también para cuidadores profesionales e instituciones
            </h2>
            <p className="text-[#0D0B2B]/55 mb-6 leading-relaxed">
              Centros geriátricos, clínicas, empresas de cuidado domiciliario y fundaciones pueden gestionar
              múltiples pacientes desde un único panel institucional con reportes detallados.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { label: "Gestión multipaciente", icon: Users },
                { label: "Reportes clínicos", icon: Activity },
                { label: "Alertas en tiempo real", icon: Bell },
                { label: "Integración con salud", icon: Heart },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "#F8F7FF" }}>
                  <item.icon className="w-5 h-5 flex-shrink-0" style={{ color: "#7C78C8" }} />
                  <span className="text-[#0D0B2B] text-sm">{item.label}</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => navigate("/register")}
              className="flex items-center gap-2 px-6 py-3 text-white rounded-full"
              style={{ background: "linear-gradient(135deg, #7C78C8, #5B57B8)" }}
            >
              Solicitar plan institucional <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6" style={{ background: "linear-gradient(135deg, #7C78C8 0%, #5B57B8 50%, #0D0B2B 100%)" }}>
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-white mb-6" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontFamily: "Georgia, serif", fontWeight: 700, lineHeight: 1.2 }}>
              DAILY no nace porque las personas olviden cosas.
              <br />
              <span style={{ color: "#C8C6F0" }}>
                DAILY nace porque nadie debería perder su tranquilidad cuando la memoria comienza a fallar.
              </span>
            </h2>
            <p className="text-white/60 mb-10 text-lg">
              Únete a más de 10,000 familias que ya encontraron paz mental con DAILY.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => navigate("/register")}
                className="flex items-center gap-2 px-8 py-4 bg-white rounded-full transition-all hover:shadow-lg"
                style={{ color: "#7C78C8", fontSize: "1rem", fontWeight: 600 }}
              >
                Comenzar 14 días gratis <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => navigate("/dashboard")}
                className="flex items-center gap-2 px-8 py-4 rounded-full border-2 border-white/40 text-white transition-all hover:bg-white/10"
                style={{ fontSize: "1rem" }}
              >
                Ver demo interactivo
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-6" style={{ background: "#0D0B2B" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #7C78C8, #A8A5E0)" }}>
                  <Calendar className="w-4 h-4 text-white" />
                </div>
                <span className="text-white" style={{ fontFamily: "Georgia, serif" }}>DAILY SKILLS</span>
              </div>
              <p className="text-white/40 text-sm leading-relaxed">
                Acompañamos y organizamos la vida diaria para brindar seguridad, apoyo y tranquilidad.
              </p>
            </div>
            {[
              { title: "Producto", links: ["Funcionalidades", "Precios", "Demo", "API"] },
              { title: "Empresa", links: ["Nosotros", "Misión", "Blog", "Prensa"] },
              { title: "Soporte", links: ["Centro de ayuda", "Contacto", "Privacidad", "Términos"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-white/80 mb-4 text-sm" style={{ fontWeight: 600 }}>{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-white/40 text-sm hover:text-white/70 transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/30 text-sm">© 2026 Daily Skills App. Todos los derechos reservados.</p>
            <p className="text-white/30 text-sm">Hecho con 💜 para las familias que más lo necesitan</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
