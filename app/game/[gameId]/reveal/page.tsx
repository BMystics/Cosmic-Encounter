"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { subscribeToGame } from "@/lib/gameService";
import { getAlienById } from "@/lib/aliens";
import { Game, Player } from "@/lib/types";
import AlienPortrait from "@/components/AlienPortrait";

const DIFFICULTY_LABELS: Record<string, string> = { green: "קל", yellow: "בינוני", red: "קשה" };
const DIFFICULTY_COLORS: Record<string, string> = {
  green: "text-green-400",
  yellow: "text-yellow-400",
  red: "text-red-400",
};
const DIFFICULTY_BORDER: Record<string, string> = {
  green: "border-green-500",
  yellow: "border-yellow-500",
  red: "border-red-500",
};

function RevealCard({ player, index }: { player: Player; index: number }) {
  const [visible, setVisible] = useState(false);
  const [showPower, setShowPower] = useState(false);
  const alien = player.selectedAlien ? getAlienById(player.selectedAlien) : null;

  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), index * 600);
    const t2 = setTimeout(() => setShowPower(true), index * 600 + 300);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [index]);

  return (
    <div
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div
        className={`rounded-2xl border-2 overflow-hidden ${
          alien ? DIFFICULTY_BORDER[alien.difficulty] : "border-slate-600"
        }`}
        style={{ background: "linear-gradient(135deg, #0f172a 0%, #0a0a1a 100%)" }}
      >
        <div className="flex items-center gap-4 p-5">
          {/* Alien Portrait */}
          {alien ? (
            <AlienPortrait alien={alien} size="lg" className="shrink-0" />
          ) : (
            <div className="w-20 h-20 rounded-xl bg-slate-800 flex items-center justify-center text-slate-500 shrink-0">
              ?
            </div>
          )}

          {/* Content */}
          <div className="flex-1 min-w-0 text-right">
            <p className="text-slate-400 text-sm mb-1">{player.name}</p>
            {alien ? (
              <>
                <h3 className="text-2xl font-bold text-white">{alien.name}</h3>
                <p className={`text-xs font-bold mt-0.5 ${DIFFICULTY_COLORS[alien.difficulty]}`}>
                  {DIFFICULTY_LABELS[alien.difficulty]} • {alien.expansion}
                </p>
                <div
                  className={`transition-all duration-500 overflow-hidden ${
                    showPower ? "max-h-32 opacity-100 mt-2" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {alien.power.substring(0, 120)}
                    {alien.power.length > 120 ? "..." : ""}
                  </p>
                </div>
              </>
            ) : (
              <p className="text-slate-500 italic">לא בחר גזע</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RevealPage() {
  const params = useParams();
  const router = useRouter();
  const gameId = params.gameId as string;
  const [game, setGame] = useState<Game | null>(null);
  const [loading, setLoading] = useState(true);
  const [allVisible, setAllVisible] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeToGame(gameId, (g) => {
      setLoading(false);
      setGame(g);
    });
    return () => unsubscribe();
  }, [gameId]);

  useEffect(() => {
    if (game) {
      const t = setTimeout(() => setAllVisible(true), game.players.length * 600 + 500);
      return () => clearTimeout(t);
    }
  }, [game]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl animate-bounce mb-4">🌟</div>
          <p className="text-yellow-300 animate-pulse text-lg">מכין את החשיפה...</p>
        </div>
      </div>
    );
  }

  if (!game) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-400">משחק לא נמצא</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen px-4 py-10">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="text-6xl mb-3 animate-bounce">🌟</div>
          <h1 className="text-4xl font-bold text-yellow-300 mb-1">חשיפת הגזעים!</h1>
          <p className="text-slate-400 text-sm">
            {game.players.filter((p) => p.hasSelected).length} מתוך{" "}
            {game.players.length} שחקנים בחרו
          </p>
        </div>

        {/* Reveal cards */}
        <div className="space-y-4 mb-10">
          {game.players.map((player, i) => (
            <RevealCard key={player.id} player={player} index={i} />
          ))}
        </div>

        {/* Footer */}
        <div
          className={`text-center transition-all duration-700 ${
            allVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <p className="text-slate-500 text-sm mb-4">שיהיה לכולם משחק מהנה! 🛸</p>
          <button
            onClick={() => router.push(`/game/${gameId}`)}
            className="text-purple-400 hover:text-purple-300 text-sm underline"
          >
            ← חזרה לדף המשחק
          </button>
        </div>
      </div>
    </main>
  );
}
