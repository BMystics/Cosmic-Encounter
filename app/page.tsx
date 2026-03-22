"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getGameByCode } from "@/lib/gameService";

export default function HomePage() {
  const router = useRouter();
  const [joinCode, setJoinCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleJoinGame() {
    if (!joinCode.trim()) {
      setError("נא להכניס קוד משחק");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const game = await getGameByCode(joinCode.trim().toUpperCase());
      if (!game) {
        setError("משחק לא נמצא. בדקו את הקוד ונסו שוב.");
      } else {
        router.push(`/game/${joinCode.trim().toUpperCase()}`);
      }
    } catch {
      setError("שגיאה בחיבור. נסו שוב.");
    }
    setLoading(false);
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* Title */}
      <div className="text-center mb-12">
        <div className="text-6xl mb-4">🛸</div>
        <h1 className="text-4xl md:text-5xl font-bold text-purple-300 mb-2 tracking-wide">
          Cosmic Encounter
        </h1>
        <p className="text-slate-400 text-lg">בחירת גזעי חיזרים</p>
      </div>

      {/* Cards */}
      <div className="flex flex-col md:flex-row gap-6 w-full max-w-2xl">
        {/* New Game */}
        <button
          onClick={() => router.push("/game/new")}
          className="cosmic-card flex-1 p-8 text-center cursor-pointer hover:border-purple-400 transition-all hover:scale-105 pulse-glow group"
        >
          <div className="text-4xl mb-4">✨</div>
          <h2 className="text-2xl font-bold text-purple-300 mb-2 group-hover:text-purple-200">
            משחק חדש
          </h2>
          <p className="text-slate-400 text-sm">
            צרו משחק חדש, הגדירו שחקנים ובחרו הרחבות
          </p>
        </button>

        {/* Join Game */}
        <div className="cosmic-card flex-1 p-8 text-center">
          <div className="text-4xl mb-4">🔗</div>
          <h2 className="text-2xl font-bold text-teal-300 mb-4">הצטרפות למשחק</h2>
          <p className="text-slate-400 text-sm mb-4">
            הכניסו את קוד המשחק שקיבלתם
          </p>
          <input
            type="text"
            value={joinCode}
            onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
            onKeyDown={(e) => e.key === "Enter" && handleJoinGame()}
            placeholder="קוד משחק (6 תווים)"
            maxLength={6}
            className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-center text-xl tracking-widest text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 mb-3"
            dir="ltr"
          />
          {error && <p className="text-red-400 text-sm mb-3">{error}</p>}
          <button
            onClick={handleJoinGame}
            disabled={loading}
            className="w-full bg-teal-700 hover:bg-teal-600 disabled:opacity-50 text-white font-bold py-3 rounded-lg transition-colors"
          >
            {loading ? "מחפש..." : "כניסה למשחק"}
          </button>
        </div>
      </div>

      <p className="text-slate-600 text-xs mt-12">
        Cosmic Encounter © Fantasy Flight Games
      </p>
    </main>
  );
}
