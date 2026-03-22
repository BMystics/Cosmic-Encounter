"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createGame } from "@/lib/gameService";
import { Expansion, Difficulty } from "@/lib/types";

const EXPANSIONS: { id: Expansion; label: string; aliens: number }[] = [
  { id: "base", label: "Base Game", aliens: 50 },
  { id: "incursion", label: "Cosmic Incursion", aliens: 20 },
  { id: "conflict", label: "Cosmic Conflict", aliens: 20 },
  { id: "alliance", label: "Cosmic Alliance", aliens: 20 },
  { id: "dominion", label: "Cosmic Dominion", aliens: 20 },
  { id: "storm", label: "Cosmic Storm", aliens: 20 },
  { id: "odyssey", label: "Cosmic Odyssey", aliens: 20 },
];

const DIFFICULTIES: { id: Difficulty; label: string; color: string; desc: string }[] = [
  { id: "green", label: "קל", color: "text-green-400 border-green-600", desc: "פשוט ללמידה" },
  { id: "yellow", label: "בינוני", color: "text-yellow-400 border-yellow-600", desc: "מורכב יותר" },
  { id: "red", label: "קשה", color: "text-red-400 border-red-600", desc: "מומחים בלבד" },
];

interface PlayerForm {
  name: string;
  code: string;
}

export default function NewGamePage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Step 1: Player count & names
  const [playerCount, setPlayerCount] = useState(4);
  const [players, setPlayers] = useState<PlayerForm[]>([
    { name: "", code: "" },
    { name: "", code: "" },
    { name: "", code: "" },
    { name: "", code: "" },
  ]);
  const [adminCode, setAdminCode] = useState("");

  // Step 2: Expansions & difficulty
  const [selectedExpansions, setSelectedExpansions] = useState<Expansion[]>(["base"]);
  const [selectedDifficulties, setSelectedDifficulties] = useState<Difficulty[]>(["green", "yellow", "red"]);

  const activePlayers = players.slice(0, playerCount);

  function updatePlayerCount(n: number) {
    setPlayerCount(n);
    const updated = [...players];
    while (updated.length < n) updated.push({ name: "", code: "" });
    setPlayers(updated);
  }

  function updatePlayer(index: number, field: "name" | "code", value: string) {
    const updated = [...players];
    updated[index] = { ...updated[index], [field]: value };
    setPlayers(updated);
  }

  function toggleExpansion(id: Expansion) {
    if (id === "base") return; // base is always included
    setSelectedExpansions((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    );
  }

  function toggleDifficulty(id: Difficulty) {
    setSelectedDifficulties((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev; // at least one must be selected
        return prev.filter((d) => d !== id);
      }
      return [...prev, id];
    });
  }

  function validateStep1(): boolean {
    for (let i = 0; i < playerCount; i++) {
      if (!activePlayers[i].name.trim()) {
        setError(`שם שחקן ${i + 1} חסר`);
        return false;
      }
      if (!activePlayers[i].code.trim()) {
        setError(`קוד אישי לשחקן ${activePlayers[i].name || i + 1} חסר`);
        return false;
      }
    }
    if (!adminCode.trim()) {
      setError("קוד מנהל המשחק חסר");
      return false;
    }
    setError("");
    return true;
  }

  async function handleCreate() {
    setLoading(true);
    setError("");
    try {
      const gameCode = await createGame({
        expansions: selectedExpansions,
        difficulties: selectedDifficulties,
        players: activePlayers.map((p) => ({ name: p.name.trim(), code: p.code.trim() })),
        adminCode: adminCode.trim(),
      });
      router.push(`/game/${gameCode}?admin=${encodeURIComponent(adminCode.trim())}`);
    } catch (e) {
      setError("שגיאה ביצירת המשחק. בדקו את חיבור האינטרנט ונסו שוב.");
    }
    setLoading(false);
  }

  return (
    <main className="min-h-screen px-4 py-10">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <button
            onClick={() => router.push("/")}
            className="text-slate-500 hover:text-slate-300 text-sm mb-4 block mx-auto transition-colors"
          >
            ← חזרה
          </button>
          <h1 className="text-3xl font-bold text-purple-300">✨ משחק חדש</h1>
        </div>

        {/* Step indicators */}
        <div className="flex justify-center gap-4 mb-8">
          {[1, 2].map((s) => (
            <div
              key={s}
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                s === step
                  ? "bg-purple-600 text-white"
                  : s < step
                  ? "bg-green-700 text-white"
                  : "bg-slate-700 text-slate-400"
              }`}
            >
              {s < step ? "✓" : s}
            </div>
          ))}
        </div>

        {/* ── STEP 1: Players ── */}
        {step === 1 && (
          <div className="cosmic-card p-6">
            <h2 className="text-xl font-bold text-white mb-6">👥 שחקנים וקודים</h2>

            {/* Player count */}
            <div className="mb-6">
              <label className="text-slate-300 text-sm mb-2 block">כמות שחקנים</label>
              <div className="flex gap-2">
                {[2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <button
                    key={n}
                    onClick={() => updatePlayerCount(n)}
                    className={`w-10 h-10 rounded-lg font-bold transition-colors ${
                      playerCount === n
                        ? "bg-purple-600 text-white"
                        : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            {/* Player rows */}
            <div className="space-y-3 mb-6">
              {activePlayers.map((p, i) => (
                <div key={i} className="flex gap-3 items-center">
                  <span className="text-slate-500 text-sm w-6 text-center">{i + 1}</span>
                  <input
                    type="text"
                    value={p.name}
                    onChange={(e) => updatePlayer(i, "name", e.target.value)}
                    placeholder={`שם שחקן ${i + 1}`}
                    className="flex-1 bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-purple-400 text-sm"
                  />
                  <input
                    type="text"
                    value={p.code}
                    onChange={(e) => updatePlayer(i, "code", e.target.value)}
                    placeholder="קוד אישי"
                    maxLength={10}
                    dir="ltr"
                    className="w-28 bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 text-sm"
                  />
                </div>
              ))}
            </div>

            {/* Admin code */}
            <div className="border-t border-slate-700 pt-4 mb-6">
              <label className="text-slate-300 text-sm mb-2 block">
                🔑 קוד מנהל המשחק (לחשיפה בסוף)
              </label>
              <input
                type="text"
                value={adminCode}
                onChange={(e) => setAdminCode(e.target.value)}
                placeholder="קוד סודי למנהל"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-yellow-400 text-sm"
                dir="ltr"
              />
            </div>

            {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

            <button
              onClick={() => validateStep1() && setStep(2)}
              className="w-full bg-purple-700 hover:bg-purple-600 text-white font-bold py-3 rounded-lg transition-colors"
            >
              הבא →
            </button>
          </div>
        )}

        {/* ── STEP 2: Expansions & Difficulty ── */}
        {step === 2 && (
          <div className="cosmic-card p-6">
            <h2 className="text-xl font-bold text-white mb-6">🎮 הרחבות ורמת קושי</h2>

            {/* Expansions */}
            <div className="mb-6">
              <label className="text-slate-300 text-sm mb-3 block">הרחבות במשחק</label>
              <div className="space-y-2">
                {EXPANSIONS.map((exp) => (
                  <button
                    key={exp.id}
                    onClick={() => toggleExpansion(exp.id)}
                    disabled={exp.id === "base"}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border transition-all text-sm ${
                      selectedExpansions.includes(exp.id)
                        ? "border-purple-500 bg-purple-900/30 text-white"
                        : "border-slate-700 bg-slate-800/30 text-slate-400"
                    } ${exp.id === "base" ? "opacity-80 cursor-default" : "hover:border-purple-400 cursor-pointer"}`}
                  >
                    <span>{exp.label}</span>
                    <span className="text-xs text-slate-500">
                      {exp.aliens} גזעים
                      {exp.id === "base" && " (תמיד פעיל)"}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty filter */}
            <div className="mb-6">
              <label className="text-slate-300 text-sm mb-3 block">
                רמת קושי – אילו גזעים להציג?
              </label>
              <div className="flex gap-3">
                {DIFFICULTIES.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => toggleDifficulty(d.id)}
                    className={`flex-1 px-3 py-4 rounded-lg border-2 transition-all text-center ${
                      selectedDifficulties.includes(d.id)
                        ? `${d.color} bg-opacity-20`
                        : "border-slate-700 text-slate-600"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full mx-auto mb-2 difficulty-dot-${d.id} ${
                        selectedDifficulties.includes(d.id) ? "opacity-100" : "opacity-30"
                      }`}
                    />
                    <div className="font-bold text-sm">{d.label}</div>
                    <div className="text-xs mt-1 text-slate-500">{d.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-lg transition-colors"
              >
                ← חזרה
              </button>
              <button
                onClick={handleCreate}
                disabled={loading}
                className="flex-2 flex-grow bg-purple-700 hover:bg-purple-600 disabled:opacity-50 text-white font-bold py-3 rounded-lg transition-colors"
              >
                {loading ? "יוצר משחק..." : "🚀 צרו משחק!"}
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
