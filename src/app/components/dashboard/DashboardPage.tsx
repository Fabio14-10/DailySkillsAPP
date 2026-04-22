import { AppLayout } from "../layout/AppLayout";
import { motion } from "motion/react";
import {
  CheckCircle, Clock, AlertTriangle, TrendingUp,
  Bell, Heart, Pill, Coffee, Dumbbell, Moon, Utensils,
  Activity, ChevronRight, User, Phone
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const weekData = [
  { day: "Lun", adherencia: 92, actividades: 8 },
  { day: "Mar", adherencia: 78, actividades: 6 },
  { day: "Mié", adherencia: 95, actividades: 9 },
  { day: "Jue", adherencia: 88, actividades: 7 },
  { day: "Vie", adherencia: 72, actividades: 7 },
  { day: "Sáb", adherencia: 60, actividades: 5 },
  { day: "Hoy", adherencia: 83, actividades: 6 },
];

const todayActivities = [
  { time: "07:00", name: "Despertar y aseo personal", status: "done", icon: "🌅", category: "Higiene" },
  { time: "08:00", name: "Desayuno nutritivo", status: "done", icon: "☕", category: "Alimentación" },
  { time: "08:30", name: "Medicamento - Donepezilo 10mg", status: "done", icon: "💊", category: "Medicación" },
  { time: "10:00", name: "Ejercicio suave - caminata 20min", status: "done", icon: "🚶", category: "Ejercicio" },
  { time: "12:30", name: "Almuerzo", status: "done", icon: "🥗", category: "Alimentación" },
  { time: "13:00", name: "Medicamento - Memantina 20mg", status: "missed", icon: "💊", category: "Medicación" },
  { time: "15:00", name: "Siesta / Descanso", status: "done", icon: "😴", category: "Descanso" },
  { time: "16:00", name: "Actividad cognitiva - lectura", status: "pending", icon: "📚", category: "Cognitivo" },
  { time: "18:30", name: "Cena", status: "pending", icon: "🍽️", category: "Alimentación" },
  { time: "21:00", name: "Medicamento nocturno", status: "pending", icon: "💊", category: "Medicación" },
  { time: "22:00", name: "Preparación para dormir", status: "pending", icon: "🌙", category: "Higiene" },
];

const patients = [
  { name: "Ana María Torres", age: 74, status: "bien", completion: 83, alert: null, avatar: "AT" },
  { name: "Roberto González", age: 81, status: "alerta", completion: 45, alert: "Medicación omitida 13:00", avatar: "RG" },
];

const alerts = [
  { type: "warning", text: "Roberto González omitió la medicación de las 13:00", time: "hace 2h", icon: Pill },
  { type: "info", text: "Ana María completó su sesión de ejercicio", time: "hace 4h", icon: Activity },
  { type: "success", text: "Ana María tomó su medicación matutina", time: "hace 6h", icon: CheckCircle },
];

const stats = [
  { label: "Actividades completadas", value: "6/11", sub: "hoy", color: "#7C78C8", icon: CheckCircle, bg: "#EEEDF9" },
  { label: "Adherencia semanal", value: "83%", sub: "+5% vs semana pasada", color: "#52C4A0", icon: TrendingUp, bg: "#F0FBF8" },
  { label: "Alertas activas", value: "1", sub: "requiere atención", color: "#E96FA4", icon: AlertTriangle, bg: "#FFF0F7" },
  { label: "Próximo recordatorio", value: "16:00", sub: "Actividad cognitiva", color: "#F4A535", icon: Clock, bg: "#FFF8EE" },
];

export function DashboardPage() {
  return (
    <AppLayout title="Dashboard familiar">
      <div className="space-y-6 max-w-7xl mx-auto">
        {/* Welcome banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl p-6 flex items-center justify-between"
          style={{ background: "linear-gradient(135deg, #0D0B2B, #1a1752, #7C78C8)" }}
        >
          <div>
            <h2 className="text-white mb-1" style={{ fontSize: "1.25rem", fontWeight: 700 }}>Buenos días, María 👋</h2>
            <p className="text-white/60 text-sm">Ana María tiene el 83% de sus actividades al día. Todo va bien hoy.</p>
          </div>
          <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: "rgba(255,255,255,0.1)" }}>
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-white text-sm">En línea</span>
          </div>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-2xl p-5"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: stat.bg }}>
                  <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                </div>
              </div>
              <p className="text-[#0D0B2B] mb-0.5" style={{ fontSize: "1.6rem", fontWeight: 700, lineHeight: 1 }}>{stat.value}</p>
              <p className="text-[#0D0B2B]/40 text-xs">{stat.label}</p>
              <p className="text-xs mt-1" style={{ color: stat.color }}>{stat.sub}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Today's timeline */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[#0D0B2B]" style={{ fontWeight: 700, fontSize: "1.05rem" }}>Rutina de hoy — Ana María</h3>
              <span className="text-xs px-3 py-1 rounded-full" style={{ background: "#EEEDF9", color: "#7C78C8" }}>17 Abr 2026</span>
            </div>
            <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
              {todayActivities.map((act, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center gap-3 p-3 rounded-xl transition-all hover:bg-[#F8F7FF]"
                >
                  <span className="text-sm w-12 text-[#0D0B2B]/40 flex-shrink-0">{act.time}</span>
                  <div className="text-xl w-8 flex-shrink-0">{act.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate" style={{ color: act.status === "missed" ? "#E96FA4" : "#0D0B2B", fontWeight: act.status === "missed" ? 600 : 400 }}>
                      {act.name}
                    </p>
                    <p className="text-xs text-[#0D0B2B]/30">{act.category}</p>
                  </div>
                  <div className="flex-shrink-0">
                    {act.status === "done" && <CheckCircle className="w-5 h-5 text-green-500" />}
                    {act.status === "missed" && <AlertTriangle className="w-5 h-5" style={{ color: "#E96FA4" }} />}
                    {act.status === "pending" && <Clock className="w-5 h-5 text-[#0D0B2B]/20" />}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-4">
            {/* Patients */}
            <div className="bg-white rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[#0D0B2B]" style={{ fontWeight: 700 }}>Pacientes</h3>
                <ChevronRight className="w-4 h-4 text-[#0D0B2B]/30" />
              </div>
              <div className="space-y-3">
                {patients.map((p, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "#F8F7FF" }}>
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs text-white flex-shrink-0"
                      style={{ background: p.status === "bien" ? "linear-gradient(135deg, #52C4A0, #3DAF8D)" : "linear-gradient(135deg, #E96FA4, #C94584)" }}>
                      {p.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[#0D0B2B] text-sm truncate" style={{ fontWeight: 600 }}>{p.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex-1 h-1.5 rounded-full" style={{ background: "#E8E7F8" }}>
                          <div className="h-full rounded-full" style={{ width: `${p.completion}%`, background: p.status === "bien" ? "#52C4A0" : "#E96FA4" }} />
                        </div>
                        <span className="text-xs text-[#0D0B2B]/40">{p.completion}%</span>
                      </div>
                      {p.alert && <p className="text-xs mt-1" style={{ color: "#E96FA4" }}>⚠ {p.alert}</p>}
                    </div>
                    <button className="p-1.5 rounded-lg hover:bg-white transition-all">
                      <Phone className="w-4 h-4" style={{ color: "#7C78C8" }} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Alerts */}
            <div className="bg-white rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[#0D0B2B]" style={{ fontWeight: 700 }}>Alertas recientes</h3>
                <span className="text-xs px-2 py-0.5 rounded-full text-white" style={{ background: "#E96FA4" }}>1 nueva</span>
              </div>
              <div className="space-y-3">
                {alerts.map((alert, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{
                        background: alert.type === "warning" ? "#FFF0F7" : alert.type === "success" ? "#F0FBF8" : "#EEEDF9"
                      }}
                    >
                      <alert.icon
                        className="w-3.5 h-3.5"
                        style={{ color: alert.type === "warning" ? "#E96FA4" : alert.type === "success" ? "#52C4A0" : "#7C78C8" }}
                      />
                    </div>
                    <div>
                      <p className="text-[#0D0B2B] text-xs leading-relaxed">{alert.text}</p>
                      <p className="text-[#0D0B2B]/30 text-xs mt-0.5">{alert.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6">
            <h3 className="text-[#0D0B2B] mb-6" style={{ fontWeight: 700 }}>Adherencia semanal (%)</h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={weekData}>
                <defs>
                  <linearGradient id="colorAdher" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C78C8" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#7C78C8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#0D0B2B", opacity: 0.4 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#0D0B2B", opacity: 0.4 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ border: "none", borderRadius: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", fontSize: "12px" }}
                  formatter={(v: number) => [`${v}%`, "Adherencia"]}
                />
                <Area type="monotone" dataKey="adherencia" stroke="#7C78C8" strokeWidth={2.5} fill="url(#colorAdher)" dot={{ fill: "#7C78C8", r: 4 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-2xl p-6">
            <h3 className="text-[#0D0B2B] mb-6" style={{ fontWeight: 700 }}>Actividades por día</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={weekData} barSize={28}>
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#0D0B2B", opacity: 0.4 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#0D0B2B", opacity: 0.4 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ border: "none", borderRadius: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", fontSize: "12px" }}
                />
                <Bar dataKey="actividades" fill="#7C78C8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
