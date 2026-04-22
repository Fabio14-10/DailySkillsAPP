import { useState } from "react";
import { AppLayout } from "../layout/AppLayout";
import { motion } from "motion/react";
import {
  CheckCircle, AlertTriangle, Clock, TrendingUp, TrendingDown,
  Phone, MessageCircle, Bell, Activity, Pill, Heart,
  Calendar, User, ChevronRight, MapPin, Shield, Smile
} from "lucide-react";
import { RadialBarChart, RadialBar, ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";

const adherenceData = [{ name: "Adherencia", value: 83, fill: "#7C78C8" }];

const categoryData = [
  { name: "Medicación", value: 95, color: "#E96FA4" },
  { name: "Alimentación", value: 88, color: "#F4A535" },
  { name: "Ejercicio", value: 72, color: "#52C4A0" },
  { name: "Higiene", value: 91, color: "#7C78C8" },
  { name: "Cognitivo", value: 65, color: "#A8A5E0" },
];

const weeklyLog = [
  { date: "Lun 14", done: 9, total: 11, pct: 82 },
  { date: "Mar 15", done: 10, total: 11, pct: 91 },
  { date: "Mié 16", done: 7, total: 11, pct: 64 },
  { date: "Jue 17", done: 11, total: 11, pct: 100 },
  { date: "Vie 18", done: 8, total: 11, pct: 73 },
  { date: "Sáb 19", done: 6, total: 11, pct: 55 },
  { date: "Hoy", done: 7, total: 11, pct: 64 },
];

const notifications = [
  { id: 1, type: "alert", icon: Pill, title: "Medicación omitida", desc: "Ana María no tomó la Memantina 20mg a las 13:00", time: "hace 2h", read: false, color: "#E96FA4" },
  { id: 2, type: "success", icon: CheckCircle, title: "Actividad completada", desc: "Completó su caminata de 20 minutos", time: "hace 5h", read: false, color: "#52C4A0" },
  { id: 3, type: "info", icon: Activity, title: "Resumen matutino", desc: "3 de 4 actividades matutinas completadas correctamente", time: "hace 7h", read: true, color: "#7C78C8" },
  { id: 4, type: "success", icon: Pill, title: "Medicación tomada", desc: "Donepezilo 10mg tomado a las 08:30", time: "hace 8h", read: true, color: "#52C4A0" },
  { id: 5, type: "alert", icon: AlertTriangle, title: "Actividad retrasada", desc: "No ha desayunado aún (programado 08:00)", time: "ayer", read: true, color: "#F4A535" },
];

const medHistory = [
  { name: "Donepezilo 10mg", time: "08:30", days: [true, true, true, true, true, false, true], adherence: 86 },
  { name: "Memantina 20mg", time: "13:00", days: [true, false, true, true, true, true, false], adherence: 71 },
  { name: "Vitamina D", time: "21:00", days: [true, true, true, true, true, true, true], adherence: 100 },
];

const careTeam = [
  { name: "Dr. Luis Rodríguez", role: "Neurólogo tratante", last: "Cita: 24 Abr", avatar: "LR", color: "#7C78C8" },
  { name: "Patricia Molina", role: "Cuidadora domiciliaria", last: "Activa hoy", avatar: "PM", color: "#52C4A0" },
  { name: "Juan Torres", role: "Hijo (autorizado)", last: "Conectado hace 2h", avatar: "JT", color: "#F4A535" },
];

export function FamilyMonitor() {
  const [activeTab, setActiveTab] = useState<"resumen" | "medicacion" | "alertas" | "equipo">("resumen");
  const [readAll, setReadAll] = useState(false);

  const unread = readAll ? 0 : notifications.filter(n => !n.read).length;

  return (
    <AppLayout title="Monitor familiar">
      <div className="max-w-5xl mx-auto">
        {/* Patient info card */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-5 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl text-white flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #7C78C8, #A8A5E0)" }}
            >
              👴
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-[#0D0B2B]" style={{ fontWeight: 700, fontSize: "1.1rem" }}>Ana María Torres</h2>
                <span className="text-xs px-2 py-0.5 rounded-full text-white" style={{ background: "#52C4A0" }}>Activa</span>
              </div>
              <p className="text-[#0D0B2B]/50 text-sm">74 años • Alzheimer leve • Cuidado domiciliario</p>
              <p className="text-[#0D0B2B]/40 text-xs flex items-center gap-1 mt-1">
                <MapPin className="w-3 h-3" /> Bogotá, Colombia
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl border text-sm transition-all hover:bg-[#EEEDF9]" style={{ borderColor: "#E8E7F8", color: "#7C78C8" }}>
              <Phone className="w-4 h-4" /> Llamar
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #7C78C8, #5B57B8)" }}>
              <MessageCircle className="w-4 h-4" /> Mensaje
            </button>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex rounded-2xl p-1 mb-6 bg-white overflow-x-auto">
          {[
            { id: "resumen", label: "📊 Resumen" },
            { id: "medicacion", label: "💊 Medicación" },
            { id: "alertas", label: `🔔 Alertas${unread > 0 ? ` (${unread})` : ""}` },
            { id: "equipo", label: "👥 Equipo de cuidado" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className="flex-shrink-0 flex-1 py-2.5 px-3 rounded-xl text-sm transition-all whitespace-nowrap"
              style={{
                background: activeTab === tab.id ? "linear-gradient(135deg, #7C78C8, #5B57B8)" : "transparent",
                color: activeTab === tab.id ? "white" : "#0D0B2B",
                fontWeight: activeTab === tab.id ? 600 : 400,
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* RESUMEN TAB */}
        {activeTab === "resumen" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              {/* Radial adherence */}
              <div className="bg-white rounded-2xl p-6">
                <h3 className="text-[#0D0B2B] mb-4" style={{ fontWeight: 700 }}>Adherencia global del mes</h3>
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <ResponsiveContainer width={120} height={120}>
                      <RadialBarChart cx="50%" cy="50%" innerRadius="60%" outerRadius="90%" data={adherenceData} startAngle={90} endAngle={-270}>
                        <RadialBar dataKey="value" cornerRadius={8} background={{ fill: "#F0EFFD" }} />
                      </RadialBarChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex items-center justify-center flex-col">
                      <span className="text-[#0D0B2B]" style={{ fontSize: "1.5rem", fontWeight: 700 }}>83%</span>
                    </div>
                  </div>
                  <div className="flex-1 space-y-2">
                    {categoryData.map((cat) => (
                      <div key={cat.name}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-[#0D0B2B]/60">{cat.name}</span>
                          <span style={{ color: cat.color, fontWeight: 600 }}>{cat.value}%</span>
                        </div>
                        <div className="h-1.5 rounded-full" style={{ background: "#F0EFFD" }}>
                          <div className="h-full rounded-full" style={{ width: `${cat.value}%`, background: cat.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Weekly log */}
              <div className="bg-white rounded-2xl p-6">
                <h3 className="text-[#0D0B2B] mb-4" style={{ fontWeight: 700 }}>Historial esta semana</h3>
                <div className="space-y-2.5">
                  {weeklyLog.map((day, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="text-[#0D0B2B]/50 text-xs w-14 flex-shrink-0">{day.date}</span>
                      <div className="flex-1 h-5 rounded-full overflow-hidden" style={{ background: "#F0EFFD" }}>
                        <motion.div
                          className="h-full rounded-full flex items-center justify-end pr-2"
                          style={{ background: day.pct >= 80 ? "#52C4A0" : day.pct >= 60 ? "#F4A535" : "#E96FA4" }}
                          initial={{ width: 0 }}
                          animate={{ width: `${day.pct}%` }}
                          transition={{ delay: i * 0.05, duration: 0.6 }}
                        />
                      </div>
                      <span
                        className="text-xs w-10 text-right flex-shrink-0"
                        style={{
                          color: day.pct >= 80 ? "#52C4A0" : day.pct >= 60 ? "#F4A535" : "#E96FA4",
                          fontWeight: 600,
                        }}
                      >
                        {day.pct}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Key metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Días consecutivos", value: "4", sub: "sin omisión de medicación", icon: Shield, color: "#52C4A0", bg: "#F0FBF8" },
                { label: "Alertas esta semana", value: "3", sub: "2 resueltas, 1 activa", icon: Bell, color: "#E96FA4", bg: "#FFF0F7" },
                { label: "Calidad del sueño", value: "Buena", sub: "promedio 7.5h diarias", icon: Smile, color: "#7C78C8", bg: "#EEEDF9" },
                { label: "Próxima cita", value: "24 Abr", sub: "Neurólogo - 10:00 AM", icon: Calendar, color: "#F4A535", bg: "#FFF8EE" },
              ].map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white rounded-2xl p-4"
                >
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3" style={{ background: m.bg }}>
                    <m.icon className="w-4 h-4" style={{ color: m.color }} />
                  </div>
                  <p className="text-[#0D0B2B]" style={{ fontWeight: 700, fontSize: "1.1rem" }}>{m.value}</p>
                  <p className="text-[#0D0B2B]/40 text-xs">{m.label}</p>
                  <p className="text-[#0D0B2B]/30 text-xs mt-0.5">{m.sub}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* MEDICACION TAB */}
        {activeTab === "medicacion" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="bg-white rounded-2xl p-5">
              <h3 className="text-[#0D0B2B] mb-2" style={{ fontWeight: 700 }}>Adherencia a medicamentos</h3>
              <p className="text-[#0D0B2B]/50 text-sm mb-5">Verde = tomado · Rojo = omitido · Gris = pendiente</p>
              <div className="space-y-5">
                {medHistory.map((med, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-4 rounded-2xl"
                    style={{ background: "#F8F7FF" }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-[#0D0B2B]" style={{ fontWeight: 600 }}>{med.name}</p>
                        <p className="text-[#0D0B2B]/40 text-sm flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {med.time} diario
                        </p>
                      </div>
                      <div className="text-right">
                        <p style={{ fontSize: "1.25rem", fontWeight: 700, color: med.adherence >= 90 ? "#52C4A0" : med.adherence >= 70 ? "#F4A535" : "#E96FA4" }}>
                          {med.adherence}%
                        </p>
                        <p className="text-[#0D0B2B]/40 text-xs">esta semana</p>
                      </div>
                    </div>
                    <div className="flex gap-1.5">
                      {["L","M","X","J","V","S","D"].map((d, di) => (
                        <div
                          key={di}
                          className="flex-1 flex flex-col items-center gap-1"
                        >
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center text-xs"
                            style={{
                              background: med.days[di] ? "#52C4A020" : "#E96FA420",
                              color: med.days[di] ? "#52C4A0" : "#E96FA4",
                            }}
                          >
                            {med.days[di] ? "✓" : "✗"}
                          </div>
                          <span className="text-[#0D0B2B]/40" style={{ fontSize: "0.65rem" }}>{d}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ALERTAS TAB */}
        {activeTab === "alertas" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
            <div className="flex items-center justify-between mb-4">
              <p className="text-[#0D0B2B]/50 text-sm">{unread} notificaciones sin leer</p>
              <button onClick={() => setReadAll(true)} className="text-sm" style={{ color: "#7C78C8" }}>
                Marcar todas como leídas
              </button>
            </div>
            {notifications.map((notif, i) => (
              <motion.div
                key={notif.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                className="bg-white rounded-2xl p-4 flex items-start gap-4"
                style={{ borderLeft: `3px solid ${(!notif.read && !readAll) ? notif.color : "transparent"}` }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: notif.color + "15" }}
                >
                  <notif.icon className="w-5 h-5" style={{ color: notif.color }} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-[#0D0B2B] text-sm" style={{ fontWeight: (!notif.read && !readAll) ? 700 : 500 }}>
                      {notif.title}
                    </p>
                    <span className="text-[#0D0B2B]/30 text-xs flex-shrink-0">{notif.time}</span>
                  </div>
                  <p className="text-[#0D0B2B]/50 text-sm mt-0.5">{notif.desc}</p>
                </div>
                {(!notif.read && !readAll) && (
                  <div className="w-2 h-2 rounded-full flex-shrink-0 mt-2" style={{ background: notif.color }} />
                )}
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* EQUIPO TAB */}
        {activeTab === "equipo" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="bg-white rounded-2xl p-5 mb-4">
              <h3 className="text-[#0D0B2B] mb-4" style={{ fontWeight: 700 }}>Equipo de cuidado de Ana María</h3>
              <div className="space-y-3">
                {careTeam.map((member, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-2xl"
                    style={{ background: "#F8F7FF" }}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-sm text-white flex-shrink-0"
                      style={{ background: `linear-gradient(135deg, ${member.color}, ${member.color}88)` }}
                    >
                      {member.avatar}
                    </div>
                    <div className="flex-1">
                      <p className="text-[#0D0B2B]" style={{ fontWeight: 600 }}>{member.name}</p>
                      <p className="text-[#0D0B2B]/50 text-sm">{member.role}</p>
                      <p className="text-[#0D0B2B]/30 text-xs mt-0.5">{member.last}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2.5 rounded-xl hover:bg-white transition-all" style={{ color: "#7C78C8" }}>
                        <MessageCircle className="w-4 h-4" />
                      </button>
                      <button className="p-2.5 rounded-xl hover:bg-white transition-all" style={{ color: "#52C4A0" }}>
                        <Phone className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
              <button
                className="w-full mt-4 py-3 rounded-xl border-2 border-dashed text-sm transition-all hover:bg-[#EEEDF9]"
                style={{ borderColor: "#7C78C8", color: "#7C78C8" }}
              >
                + Agregar miembro al equipo
              </button>
            </div>

            {/* Emergency protocol */}
            <div className="bg-white rounded-2xl p-5" style={{ border: "1px solid #FFF0F7" }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "#FFF0F7" }}>
                  <AlertTriangle className="w-5 h-5" style={{ color: "#E96FA4" }} />
                </div>
                <div>
                  <h3 className="text-[#0D0B2B]" style={{ fontWeight: 700 }}>Protocolo de emergencia</h3>
                  <p className="text-[#0D0B2B]/50 text-xs">Configurado y activo</p>
                </div>
              </div>
              <p className="text-[#0D0B2B]/60 text-sm mb-4">
                En caso de emergencia, DAILY notificará automáticamente a todos los miembros del equipo y sugerirá llamar al número de emergencias configurado.
              </p>
              <button className="text-sm" style={{ color: "#E96FA4" }}>
                Configurar protocolo →
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </AppLayout>
  );
}
