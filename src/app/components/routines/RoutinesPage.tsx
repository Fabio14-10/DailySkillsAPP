import { useState } from "react";
import { AppLayout } from "../layout/AppLayout";
import { motion, AnimatePresence } from "motion/react";
import {
  Plus, Edit2, Trash2, Clock, Bell, ChevronRight,
  X, Check, Coffee, Pill, Dumbbell, Book, Moon, Utensils,
  Music, Heart, Brain, Bath, Home, Sun
} from "lucide-react";

type ActivityStatus = "active" | "paused";

interface Activity {
  id: number;
  time: string;
  name: string;
  emoji: string;
  category: string;
  days: string[];
  reminder: boolean;
  status: ActivityStatus;
  color: string;
}

const DAYS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

const categories = [
  { id: "higiene", name: "Higiene", emoji: "🪥", color: "#52C4A0" },
  { id: "alimentacion", name: "Alimentación", emoji: "🍽️", color: "#F4A535" },
  { id: "medicacion", name: "Medicación", emoji: "💊", color: "#E96FA4" },
  { id: "ejercicio", name: "Ejercicio", emoji: "🏃", color: "#52C4A0" },
  { id: "cognitivo", name: "Actividad Cognitiva", emoji: "🧠", color: "#7C78C8" },
  { id: "descanso", name: "Descanso", emoji: "😴", color: "#A8A5E0" },
  { id: "social", name: "Social / Familiar", emoji: "👨‍👩‍👧", color: "#F4A535" },
  { id: "otro", name: "Otro", emoji: "📌", color: "#7C78C8" },
];

const initialActivities: Activity[] = [
  { id: 1, time: "07:00", name: "Despertar y aseo personal", emoji: "🪥", category: "Higiene", days: ["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"], reminder: true, status: "active", color: "#52C4A0" },
  { id: 2, time: "08:00", name: "Desayuno nutritivo", emoji: "☕", category: "Alimentación", days: ["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"], reminder: true, status: "active", color: "#F4A535" },
  { id: 3, time: "08:30", name: "Donepezilo 10mg", emoji: "💊", category: "Medicación", days: ["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"], reminder: true, status: "active", color: "#E96FA4" },
  { id: 4, time: "10:00", name: "Caminata 20 minutos", emoji: "🚶", category: "Ejercicio", days: ["Lun","Mié","Vie"], reminder: false, status: "active", color: "#52C4A0" },
  { id: 5, time: "12:30", name: "Almuerzo", emoji: "🥗", category: "Alimentación", days: ["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"], reminder: true, status: "active", color: "#F4A535" },
  { id: 6, time: "13:00", name: "Memantina 20mg", emoji: "💊", category: "Medicación", days: ["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"], reminder: true, status: "active", color: "#E96FA4" },
  { id: 7, time: "15:00", name: "Siesta o descanso", emoji: "😴", category: "Descanso", days: ["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"], reminder: false, status: "active", color: "#A8A5E0" },
  { id: 8, time: "16:00", name: "Lectura o actividad cognitiva", emoji: "📚", category: "Actividad Cognitiva", days: ["Lun","Mar","Mié","Jue","Vie"], reminder: true, status: "active", color: "#7C78C8" },
  { id: 9, time: "18:30", name: "Cena", emoji: "🍽️", category: "Alimentación", days: ["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"], reminder: true, status: "active", color: "#F4A535" },
  { id: 10, time: "21:00", name: "Medicamento nocturno", emoji: "💊", category: "Medicación", days: ["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"], reminder: true, status: "active", color: "#E96FA4" },
  { id: 11, time: "22:00", name: "Higiene antes de dormir", emoji: "🌙", category: "Higiene", days: ["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"], reminder: false, status: "active", color: "#5B57B8" },
];

export function RoutinesPage() {
  const [activities, setActivities] = useState<Activity[]>(initialActivities);
  const [showModal, setShowModal] = useState(false);
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null);
  const [filterCategory, setFilterCategory] = useState("all");
  const [newActivity, setNewActivity] = useState({
    time: "09:00",
    name: "",
    emoji: "📌",
    category: "otro",
    days: ["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"] as string[],
    reminder: true,
  });

  const filtered = filterCategory === "all"
    ? activities
    : activities.filter(a => a.category.toLowerCase().includes(filterCategory));

  const handleSave = () => {
    if (!newActivity.name.trim()) return;
    if (editingActivity) {
      setActivities(prev => prev.map(a => a.id === editingActivity.id
        ? { ...a, ...newActivity, color: categories.find(c => c.id === newActivity.category)?.color ?? "#7C78C8" }
        : a
      ));
    } else {
      const cat = categories.find(c => c.id === newActivity.category);
      setActivities(prev => [...prev, {
        id: Date.now(),
        ...newActivity,
        status: "active",
        color: cat?.color ?? "#7C78C8",
      }]);
    }
    setShowModal(false);
    setEditingActivity(null);
    setNewActivity({ time: "09:00", name: "", emoji: "📌", category: "otro", days: ["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"], reminder: true });
  };

  const openEdit = (act: Activity) => {
    setEditingActivity(act);
    setNewActivity({
      time: act.time,
      name: act.name,
      emoji: act.emoji,
      category: act.category.toLowerCase().replace(" ", ""),
      days: act.days,
      reminder: act.reminder,
    });
    setShowModal(true);
  };

  const deleteActivity = (id: number) => {
    setActivities(prev => prev.filter(a => a.id !== id));
  };

  const toggleDay = (day: string) => {
    setNewActivity(prev => ({
      ...prev,
      days: prev.days.includes(day) ? prev.days.filter(d => d !== day) : [...prev.days, day],
    }));
  };

  const grouped = filtered.reduce((acc, act) => {
    const hour = parseInt(act.time.split(":")[0]);
    const period = hour < 12 ? "Mañana" : hour < 18 ? "Tarde" : "Noche";
    if (!acc[period]) acc[period] = [];
    acc[period].push(act);
    return acc;
  }, {} as Record<string, Activity[]>);

  const periodIcons: Record<string, string> = { "Mañana": "🌅", "Tarde": "☀️", "Noche": "🌙" };

  return (
    <AppLayout title="Gestión de Rutinas">
      <div className="max-w-4xl mx-auto">
        {/* Header actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <p className="text-[#0D0B2B]/50 text-sm">Rutinas de: <strong className="text-[#7C78C8]">Ana María Torres</strong></p>
          </div>
          <button
            onClick={() => { setEditingActivity(null); setShowModal(true); }}
            className="flex items-center gap-2 px-5 py-3 text-white rounded-xl transition-all hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #7C78C8, #5B57B8)" }}
          >
            <Plus className="w-4 h-4" />
            Nueva actividad
          </button>
        </div>

        {/* Category filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
          <button
            onClick={() => setFilterCategory("all")}
            className="flex-shrink-0 px-4 py-2 rounded-full text-sm transition-all"
            style={{ background: filterCategory === "all" ? "#7C78C8" : "#F0EFFD", color: filterCategory === "all" ? "white" : "#7C78C8" }}
          >
            Todas
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setFilterCategory(cat.id)}
              className="flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm transition-all"
              style={{
                background: filterCategory === cat.id ? cat.color : "#F0EFFD",
                color: filterCategory === cat.id ? "white" : cat.color,
              }}
            >
              <span>{cat.emoji}</span>
              {cat.name}
            </button>
          ))}
        </div>

        {/* Stats mini */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: "Actividades totales", value: activities.length, color: "#7C78C8", bg: "#EEEDF9" },
            { label: "Con recordatorio", value: activities.filter(a => a.reminder).length, color: "#E96FA4", bg: "#FFF0F7" },
            { label: "Días de la semana", value: "7/7", color: "#52C4A0", bg: "#F0FBF8" },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 text-center">
              <p style={{ fontSize: "1.5rem", fontWeight: 700, color: stat.color }}>{stat.value}</p>
              <p className="text-[#0D0B2B]/50 text-xs">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Activity list by period */}
        <div className="space-y-6">
          {["Mañana", "Tarde", "Noche"].map(period => {
            const group = grouped[period];
            if (!group || group.length === 0) return null;
            const sorted = [...group].sort((a, b) => a.time.localeCompare(b.time));
            return (
              <div key={period}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">{periodIcons[period]}</span>
                  <h3 className="text-[#0D0B2B]" style={{ fontWeight: 700 }}>{period}</h3>
                  <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "#EEEDF9", color: "#7C78C8" }}>
                    {sorted.length} actividades
                  </span>
                </div>
                <div className="space-y-2">
                  {sorted.map((act, i) => (
                    <motion.div
                      key={act.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="bg-white rounded-2xl p-4 flex items-center gap-4 group hover:shadow-md transition-all"
                    >
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: act.color + "15" }}>
                        {act.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="text-[#0D0B2B] text-sm" style={{ fontWeight: 600 }}>{act.name}</p>
                          <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: act.color + "15", color: act.color }}>{act.category}</span>
                        </div>
                        <div className="flex items-center gap-3 mt-1">
                          <div className="flex items-center gap-1 text-xs text-[#0D0B2B]/40">
                            <Clock className="w-3 h-3" />{act.time}
                          </div>
                          {act.reminder && (
                            <div className="flex items-center gap-1 text-xs" style={{ color: "#7C78C8" }}>
                              <Bell className="w-3 h-3" /> Recordatorio
                            </div>
                          )}
                          <div className="flex gap-1">
                            {act.days.length === 7 ? (
                              <span className="text-xs text-[#0D0B2B]/40">Todos los días</span>
                            ) : (
                              act.days.map(d => (
                                <span key={d} className="text-xs px-1.5 py-0.5 rounded-md" style={{ background: "#F0EFFD", color: "#7C78C8" }}>{d}</span>
                              ))
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => openEdit(act)}
                          className="p-2 rounded-lg hover:bg-[#EEEDF9] transition-all"
                        >
                          <Edit2 className="w-4 h-4" style={{ color: "#7C78C8" }} />
                        </button>
                        <button
                          onClick={() => deleteActivity(act.id)}
                          className="p-2 rounded-lg hover:bg-[#FFF0F7] transition-all"
                        >
                          <Trash2 className="w-4 h-4 text-[#E96FA4]" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-[#0D0B2B]" style={{ fontSize: "1.25rem", fontWeight: 700 }}>
                  {editingActivity ? "Editar actividad" : "Nueva actividad"}
                </h2>
                <button onClick={() => setShowModal(false)} className="p-2 rounded-xl hover:bg-[#F8F7FF]">
                  <X className="w-5 h-5 text-[#0D0B2B]/50" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[#0D0B2B] mb-2 text-sm font-medium">Nombre de la actividad</label>
                  <input
                    type="text"
                    value={newActivity.name}
                    onChange={e => setNewActivity({ ...newActivity, name: e.target.value })}
                    placeholder="Ej: Tomar medicamento..."
                    className="w-full px-4 py-3 rounded-xl border text-sm outline-none"
                    style={{ borderColor: "#E8E7F8", background: "#F8F7FF", color: "#0D0B2B" }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#0D0B2B] mb-2 text-sm font-medium">Hora</label>
                    <input
                      type="time"
                      value={newActivity.time}
                      onChange={e => setNewActivity({ ...newActivity, time: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border text-sm outline-none"
                      style={{ borderColor: "#E8E7F8", background: "#F8F7FF", color: "#0D0B2B" }}
                    />
                  </div>
                  <div>
                    <label className="block text-[#0D0B2B] mb-2 text-sm font-medium">Emoji</label>
                    <input
                      type="text"
                      value={newActivity.emoji}
                      onChange={e => setNewActivity({ ...newActivity, emoji: e.target.value })}
                      placeholder="📌"
                      className="w-full px-4 py-3 rounded-xl border text-sm outline-none text-center text-xl"
                      style={{ borderColor: "#E8E7F8", background: "#F8F7FF", color: "#0D0B2B" }}
                      maxLength={2}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#0D0B2B] mb-2 text-sm font-medium">Categoría</label>
                  <div className="grid grid-cols-2 gap-2">
                    {categories.map(cat => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setNewActivity({ ...newActivity, category: cat.id })}
                        className="flex items-center gap-2 p-2.5 rounded-xl border text-sm transition-all"
                        style={{
                          borderColor: newActivity.category === cat.id ? cat.color : "#E8E7F8",
                          background: newActivity.category === cat.id ? cat.color + "15" : "white",
                          color: newActivity.category === cat.id ? cat.color : "#0D0B2B",
                        }}
                      >
                        <span>{cat.emoji}</span>
                        <span style={{ fontSize: "0.75rem" }}>{cat.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[#0D0B2B] mb-2 text-sm font-medium">Días de la semana</label>
                  <div className="flex gap-2 flex-wrap">
                    {DAYS.map(day => (
                      <button
                        key={day}
                        type="button"
                        onClick={() => toggleDay(day)}
                        className="w-10 h-10 rounded-xl text-sm transition-all"
                        style={{
                          background: newActivity.days.includes(day) ? "linear-gradient(135deg, #7C78C8, #5B57B8)" : "#F0EFFD",
                          color: newActivity.days.includes(day) ? "white" : "#7C78C8",
                          fontWeight: newActivity.days.includes(day) ? 600 : 400,
                        }}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl" style={{ background: "#F8F7FF" }}>
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4" style={{ color: "#7C78C8" }} />
                    <span className="text-sm text-[#0D0B2B]">Activar recordatorio</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setNewActivity({ ...newActivity, reminder: !newActivity.reminder })}
                    className="w-10 h-6 rounded-full transition-all relative"
                    style={{ background: newActivity.reminder ? "#7C78C8" : "#E8E7F8" }}
                  >
                    <div
                      className="absolute top-1 w-4 h-4 rounded-full bg-white transition-all"
                      style={{ left: newActivity.reminder ? "calc(100% - 1.25rem)" : "0.25rem" }}
                    />
                  </button>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 rounded-xl border text-sm text-[#0D0B2B]/50 hover:bg-[#F8F7FF] transition-all"
                  style={{ borderColor: "#E8E7F8" }}
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSave}
                  className="flex-1 py-3 text-white rounded-xl transition-all hover:opacity-90 flex items-center justify-center gap-2"
                  style={{ background: "linear-gradient(135deg, #7C78C8, #5B57B8)" }}
                >
                  <Check className="w-4 h-4" />
                  {editingActivity ? "Guardar cambios" : "Crear actividad"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AppLayout>
  );
}
