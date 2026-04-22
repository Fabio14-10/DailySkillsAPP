import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle, Clock, Volume2, Sun, Moon, Coffee, Pill, Dumbbell, Book, Utensils, Heart, Phone, ArrowLeft } from "lucide-react";

const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return { text: "¡Buenos días!", icon: "🌅", color: "#F4A535" };
  if (h < 18) return { text: "¡Buenas tardes!", icon: "☀️", color: "#F4A535" };
  return { text: "¡Buenas noches!", icon: "🌙", color: "#7C78C8" };
};

const activities = [
  { id: 1, time: "07:00", name: "Despertar y lavarse los dientes", emoji: "🪥", color: "#52C4A0", bg: "#F0FBF8", done: true, category: "Higiene" },
  { id: 2, time: "08:00", name: "Desayuno", emoji: "☕", color: "#F4A535", bg: "#FFF8EE", done: true, category: "Alimentación" },
  { id: 3, time: "08:30", name: "Tomar pastilla azul", emoji: "💊", color: "#7C78C8", bg: "#EEEDF9", done: true, category: "Medicación" },
  { id: 4, time: "10:00", name: "Caminar 20 minutos", emoji: "🚶", color: "#52C4A0", bg: "#F0FBF8", done: true, category: "Ejercicio" },
  { id: 5, time: "12:30", name: "Almuerzo", emoji: "🥗", color: "#F4A535", bg: "#FFF8EE", done: true, category: "Alimentación" },
  { id: 6, time: "13:00", name: "Tomar pastilla blanca", emoji: "💊", color: "#E96FA4", bg: "#FFF0F7", done: false, current: true, category: "Medicación" },
  { id: 7, time: "16:00", name: "Leer un rato", emoji: "📚", color: "#7C78C8", bg: "#EEEDF9", done: false, category: "Actividad" },
  { id: 8, time: "18:30", name: "Cena", emoji: "🍽️", color: "#F4A535", bg: "#FFF8EE", done: false, category: "Alimentación" },
  { id: 9, time: "21:00", name: "Tomar pastilla de la noche", emoji: "💊", color: "#7C78C8", bg: "#EEEDF9", done: false, category: "Medicación" },
  { id: 10, time: "22:00", name: "Prepararse para dormir", emoji: "🌙", color: "#5B57B8", bg: "#EEEDF9", done: false, category: "Higiene" },
];

const contacts = [
  { name: "María (hija)", phone: "+57 310 456 7890", emoji: "👩", color: "#E96FA4" },
  { name: "Dr. Rodríguez", phone: "+57 320 123 4567", emoji: "👨‍⚕️", color: "#52C4A0" },
  { name: "Cuidadora Patricia", phone: "+57 315 789 0123", emoji: "👩‍⚕️", color: "#7C78C8" },
];

export function PatientView() {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [completedActivities, setCompletedActivities] = useState<number[]>([1, 2, 3, 4, 5]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [activeTab, setActiveTab] = useState<"activities" | "contacts">("activities");
  const greeting = getGreeting();

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit", hour12: true });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long" });
  };

  const toggleActivity = (id: number) => {
    setCompletedActivities(prev => {
      if (prev.includes(id)) return prev.filter(a => a !== id);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
      return [...prev, id];
    });
  };

  const completedCount = completedActivities.length;
  const totalCount = activities.length;
  const progress = (completedCount / totalCount) * 100;

  return (
    <div
      className="min-h-screen"
      style={{ background: "linear-gradient(160deg, #F0EFFD 0%, #EEEDF9 50%, #E8E7F8 100%)", fontFamily: "'Inter', sans-serif" }}
    >
      {/* Header */}
      <div className="px-6 pt-6 pb-4 flex items-center justify-between">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-[#7C78C8] text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Panel familiar</span>
        </button>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs text-[#0D0B2B]">Vista Paciente</span>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-6 pb-10">
        {/* Greeting & Time */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="text-6xl mb-4">{greeting.icon}</div>
          <h1 className="text-[#0D0B2B] mb-2" style={{ fontSize: "2.5rem", fontFamily: "Georgia, serif", fontWeight: 700 }}>
            {greeting.text}
          </h1>
          <p className="text-[#0D0B2B]/70 mb-4" style={{ fontSize: "1.25rem" }}>Ana María</p>
          <div
            className="inline-block px-8 py-4 rounded-2xl bg-white/80"
            style={{ boxShadow: "0 4px 24px rgba(124,120,200,0.12)" }}
          >
            <p className="text-[#0D0B2B]" style={{ fontSize: "3rem", fontWeight: 700, fontVariantNumeric: "tabular-nums", color: "#0D0B2B" }}>
              {formatTime(currentTime)}
            </p>
            <p className="text-[#0D0B2B]/50 capitalize" style={{ fontSize: "1rem" }}>
              {formatDate(currentTime)}
            </p>
          </div>
        </motion.div>

        {/* Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl p-6 mb-6"
          style={{ boxShadow: "0 4px 24px rgba(124,120,200,0.1)" }}
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-[#0D0B2B]" style={{ fontSize: "1.1rem", fontWeight: 700 }}>Mi día de hoy</p>
              <p className="text-[#0D0B2B]/50 text-sm">{completedCount} de {totalCount} actividades</p>
            </div>
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #7C78C8, #A8A5E0)", boxShadow: "0 4px 12px rgba(124,120,200,0.3)" }}
            >
              <span className="text-white text-sm font-bold">{Math.round(progress)}%</span>
            </div>
          </div>
          <div className="h-3 rounded-full" style={{ background: "#F0EFFD" }}>
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #7C78C8, #52C4A0)" }}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
          {progress === 100 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center mt-3 text-sm"
              style={{ color: "#52C4A0", fontWeight: 600 }}
            >
              🎉 ¡Completaste todas tus actividades del día! ¡Excelente!
            </motion.p>
          )}
        </motion.div>

        {/* Tabs */}
        <div className="flex rounded-2xl p-1 mb-5 bg-white/80">
          {(["activities", "contacts"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="flex-1 py-3 rounded-xl text-sm transition-all"
              style={{
                background: activeTab === tab ? "linear-gradient(135deg, #7C78C8, #5B57B8)" : "transparent",
                color: activeTab === tab ? "white" : "#0D0B2B",
                fontWeight: activeTab === tab ? 600 : 400,
              }}
            >
              {tab === "activities" ? "📋 Mis actividades" : "📞 Contactos"}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "activities" ? (
            <motion.div
              key="activities"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-3"
            >
              {activities.map((act, i) => {
                const isDone = completedActivities.includes(act.id);
                return (
                  <motion.button
                    key={act.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => toggleActivity(act.id)}
                    className="w-full rounded-3xl p-5 text-left transition-all active:scale-98"
                    style={{
                      background: isDone ? "white" : "white",
                      boxShadow: act.current && !isDone ? `0 4px 20px ${act.color}30` : "0 2px 12px rgba(124,120,200,0.08)",
                      border: act.current && !isDone ? `2px solid ${act.color}` : "2px solid transparent",
                      opacity: isDone ? 0.7 : 1,
                    }}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                        style={{ background: isDone ? "#F8F7FF" : act.bg }}
                      >
                        {act.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[#0D0B2B]/40 text-sm">{act.time}</span>
                          {act.current && !isDone && (
                            <span className="text-xs px-2 py-0.5 rounded-full text-white" style={{ background: act.color, fontSize: "0.65rem" }}>
                              AHORA
                            </span>
                          )}
                        </div>
                        <p
                          className="text-[#0D0B2B]"
                          style={{ fontSize: "1rem", fontWeight: 600, textDecoration: isDone ? "line-through" : "none", opacity: isDone ? 0.5 : 1 }}
                        >
                          {act.name}
                        </p>
                        <p className="text-sm" style={{ color: act.color }}>{act.category}</p>
                      </div>
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all"
                        style={{
                          background: isDone ? "#52C4A020" : act.bg,
                          border: `2px solid ${isDone ? "#52C4A0" : act.color + "40"}`,
                        }}
                      >
                        {isDone ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : (
                          <Clock className="w-5 h-5" style={{ color: act.color }} />
                        )}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="contacts"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-3"
            >
              <p className="text-[#0D0B2B]/50 text-sm text-center mb-6">
                Toca en cualquier contacto para llamar
              </p>
              {contacts.map((contact, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-3xl p-5"
                  style={{ boxShadow: "0 2px 12px rgba(124,120,200,0.08)" }}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
                      style={{ background: contact.color + "15" }}
                    >
                      {contact.emoji}
                    </div>
                    <div className="flex-1">
                      <p className="text-[#0D0B2B]" style={{ fontSize: "1.1rem", fontWeight: 700 }}>{contact.name}</p>
                      <p className="text-[#0D0B2B]/50 text-sm">{contact.phone}</p>
                    </div>
                    <button
                      className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all hover:scale-105 active:scale-95"
                      style={{ background: contact.color }}
                    >
                      <Phone className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </motion.div>
              ))}

              <div className="bg-white rounded-3xl p-5 mt-6" style={{ boxShadow: "0 2px 12px rgba(124,120,200,0.08)" }}>
                <div className="text-center">
                  <div className="text-4xl mb-3">🆘</div>
                  <p className="text-[#0D0B2B] mb-3" style={{ fontWeight: 700, fontSize: "1.1rem" }}>Emergencia</p>
                  <button
                    className="w-full py-4 rounded-2xl text-white transition-all hover:opacity-90"
                    style={{ background: "linear-gradient(135deg, #E96FA4, #C94584)", fontSize: "1rem", fontWeight: 700 }}
                  >
                    📞 Llamar al 123
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Confetti overlay */}
      <AnimatePresence>
        {showConfetti && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center pointer-events-none z-50"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="bg-white rounded-3xl px-10 py-8 text-center shadow-2xl"
            >
              <div className="text-5xl mb-2">🎉</div>
              <p className="text-[#0D0B2B]" style={{ fontSize: "1.25rem", fontWeight: 700 }}>¡Muy bien!</p>
              <p className="text-[#7C78C8] text-sm">Actividad completada</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
