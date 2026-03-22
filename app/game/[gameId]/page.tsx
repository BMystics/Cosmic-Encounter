"use client";

import { useState, useEffect } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import { subscribeToGame, revealGame } from "@/lib/gameService";
import { getAlienById } from "@/lib/aliens";
import { Game, Player } from "@/lib/types";
import {
  savePlayerSession,
  getPlayerSession,
  saveAdminSession,
  getAdminSession,
} from "@/lib/session";
import AlienPortrait from "@/components/AlienPortrait";

export default function GameLobbyPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const gameId = params.gameId as string;
  const adminQueryCode = searchParams.get("admin") || "";

  const [game, setGame] = useState<Game | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  // Player login modal
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [enteredCode, setEnteredCode] = useState("");
  const [codeError, setCodeError] = useState("");

  // Admin modal
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminCodeInput, setAdminCodeInput] = useState(adminQueryCode);
  const [adminError, setAdminError] = useState("");
  const [revealing, setRevealing] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeToGame(gameId, (g) => {
      setLoading(false);
      if (!g) {
        setNotFound(true);
      } else {
        setGame(g);
        // Pre-fill admin code from session or URL
        const savedAdmin = getAdminSession(gameId);
        if (savedAdmin) setAdminCodeInput(savedAdmin);
        else if (adminQueryCode) {
          setAdminCodeInput(adminQueryCode);
          saveAdminSession(gameId, adminQueryCode);
        }
      }
    });
    return () => unsubscribe();
  }, [gameId, adminQueryCode]);

  function handlePlayerClick(player: Player) {
    if (player.hasSelected) {
      // Allow re-viewing their chosen alien
      const session = getPlayerSession(gameId);
      if (session?.playerId === player.id) {
        router.push(`/game/${gameId}/select?player=${player.id}`);
        return;
      }
      return;
    }
    // Check if already logged in via session
    const session = getPlayerSession(gameId);
    if (session?.playerId === player.id) {
      router.push(`/game/${gameId}/select?player=${player.id}`);
      return;
    }
    setSelectedPlayer(player);
    setEnteredCode("");
    setCodeError("");
  }

  function handlePlayerLogin() {
    if (!selectedPlayer) return;
    if (enteredCode.trim() === selectedPlayer.code.trim()) {
      savePlayerSession(gameId, {
        playerId: selectedPlayer.id,
        playerName: selectedPlayer.name,
      });
      router.push(`/game/${gameId}/select?player=${selectedPlayer.id}`);
    } else {
      setCodeError("קוד שגוי. נסה שוב.");
    }
  }

  async function handleReveal() {
    if (!game) return;
    if (adminCodeInput.trim() !== game.adminCode.trim()) {
      setAdminError("קוד מנהל שגוי");
      return;
    }
    saveAdminSession(gameId, adminCodeInput.trim());
    setRevealing(true);
    try {
      await revealGame(gameId);
      router.push(`/game/${gameId}/reveal`);
    } catch {
      setAdminError("שגיאה. נסה שוב.");
    }
    setRevealing(false);
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl animate-bounce mb-4">🛸</div>
          <p className="text-purple-300 text-lg animate-pulse">טוען משחק...</p>
        </div>
      </div>
    );
  }

  if (notFound || !game) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <div className="text-5xl">❓</div>
        <p className="text-slate-300 text-xl">משחק לא נמצא</p>
        <p className="text-slate-500 text-sm">בדקו שהקוד נכון</p>
        <button
          onClick={() => router.push("/")}
          className="mt-2 text-purple-400 hover:text-purple-300 underline"
        >
          חזרה לדף הבית
        </button>
      </div>
    );
  }

  const allSelected = game.players.every((p) => p.hasSelected);
  const selectedCount = game.players.filter((p) => p.hasSelected).length;
  const currentSession = getPlayerSession(gameId);

  return (
    <main className="min-h-screen px-4 py-10">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <button
            onClick={() => router.push("/")}
            className="text-slate-500 hover:text-slate-300 text-sm mb-3 block mx-auto transition-colors"
          >
            ← דף הבית
          </button>
          <div className="text-5xl mb-3">🛸</div>
          <h1 className="text-3xl font-bold text-purple-300">Cosmic Encounter</h1>
          <div className="mt-3 inline-block bg-slate-900 border border-slate-700 rounded-xl px-5 py-2">
            <span className="text-slate-400 text-xs ml-2">קוד משחק</span>
            <span className="text-white font-mono font-bold text-xl tracking-[0.3em]" dir="ltr">
              {gameId}
            </span>
          </div>
          {currentSession && (
            <p className="text-teal-400 text-xs mt-2">
              מחובר כ: {currentSession.playerName}
            </p>
          )}
        </div>

        {/* Status bar */}
        <div className="cosmic-card p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-sm">התקדמות בחירת גזעים</span>
            <span className="text-white font-bold text-sm">
              {selectedCount}/{game.players.length}
            </span>
          </div>
          <div className="bg-slate-700 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-purple-600 to-teal-500 h-3 rounded-full transition-all duration-700"
              style={{ width: `${(selectedCount / game.players.length) * 100}%` }}
            />
          </div>
          <p className="text-slate-400 text-xs mt-2 text-center">
            {game.status === "revealed"
              ? "✅ כל הגזעים נחשפו!"
              : allSelected
              ? "🎉 כולם בחרו! מנהל המשחק יכול לחשוף"
              : `⏳ ממתין לעוד ${game.players.length - selectedCount} שחקנים`}
          </p>
        </div>

        {/* Player list */}
        <div className="space-y-3 mb-8">
          {game.players.map((player) => {
            const isCurrentUser = currentSession?.playerId === player.id;
            const selectedAlien = player.selectedAlien ? getAlienById(player.selectedAlien) : null;

            return (
              <button
                key={player.id}
                onClick={() => handlePlayerClick(player)}
                className={`w-full cosmic-card p-4 flex items-center gap-4 transition-all text-right ${
                  !player.hasSelected && game.status !== "revealed"
                    ? "hover:border-purple-400 hover:scale-[1.01] cursor-pointer"
                    : player.hasSelected && isCurrentUser
                    ? "hover:border-teal-400 cursor-pointer"
                    : "cursor-default"
                } ${isCurrentUser ? "border-teal-700" : ""}`}
              >
                {/* Avatar or alien portrait */}
                <div className="shrink-0">
                  {player.hasSelected && selectedAlien && game.status === "revealed" ? (
                    <AlienPortrait alien={selectedAlien} size="sm" />
                  ) : (
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl ${
                        player.hasSelected
                          ? "bg-green-900 text-green-300"
                          : isCurrentUser
                          ? "bg-teal-900 text-teal-300"
                          : "bg-purple-900 text-purple-300"
                      }`}
                    >
                      {player.hasSelected ? "✓" : player.name[0]?.toUpperCase()}
                    </div>
                  )}
                </div>

                {/* Player info */}
                <div className="flex-1 min-w-0 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {isCurrentUser && (
                      <span className="text-xs bg-teal-900 text-teal-400 px-2 py-0.5 rounded-full">
                        אתה
                      </span>
                    )}
                    <span className="text-white font-medium">{player.name}</span>
                  </div>
                  <p className="text-slate-500 text-xs mt-0.5">
                    {player.hasSelected
                      ? game.status === "revealed" && selectedAlien
                        ? selectedAlien.name
                        : "בחר גזע ✅"
                      : isCurrentUser
                      ? "לחץ להמשיך לבחירה →"
                      : "לחץ לכניסה →"}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Actions */}
        {game.status === "revealed" ? (
          <button
            onClick={() => router.push(`/game/${gameId}/reveal`)}
            className="w-full bg-gradient-to-r from-yellow-700 to-orange-700 hover:from-yellow-600 hover:to-orange-600 text-white font-bold py-4 rounded-xl text-lg transition-all pulse-glow"
          >
            🌟 צפה בחשיפת הגזעים
          </button>
        ) : (
          <button
            onClick={() => setShowAdminModal(true)}
            className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-yellow-600 text-slate-400 hover:text-yellow-300 font-medium py-3 rounded-xl transition-all text-sm"
          >
            🔑 כניסת מנהל משחק
          </button>
        )}
      </div>

      {/* ── Player login modal ── */}
      {selectedPlayer && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="cosmic-card p-6 max-w-sm w-full">
            <div className="text-center mb-4">
              <div className="w-16 h-16 rounded-full bg-purple-900 flex items-center justify-center text-3xl font-bold text-purple-300 mx-auto mb-3">
                {selectedPlayer.name[0]?.toUpperCase()}
              </div>
              <h2 className="text-xl font-bold text-white">שלום, {selectedPlayer.name}!</h2>
              <p className="text-slate-400 text-sm mt-1">הכניסו את הקוד האישי שלכם</p>
            </div>
            <input
              type="password"
              value={enteredCode}
              onChange={(e) => setEnteredCode(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handlePlayerLogin()}
              placeholder="••••••"
              autoFocus
              className="w-full bg-slate-800 border border-slate-600 rounded-xl px-4 py-3 text-white text-center text-lg placeholder-slate-600 focus:outline-none focus:border-purple-400 mb-3 tracking-widest"
            />
            {codeError && (
              <p className="text-red-400 text-sm mb-3 text-center">{codeError}</p>
            )}
            <div className="flex gap-3">
              <button
                onClick={() => setSelectedPlayer(null)}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-xl transition-colors"
              >
                ביטול
              </button>
              <button
                onClick={handlePlayerLogin}
                className="flex-1 bg-purple-700 hover:bg-purple-600 text-white font-bold py-3 rounded-xl transition-colors"
              >
                כניסה →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Admin modal ── */}
      {showAdminModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="cosmic-card p-6 max-w-sm w-full">
            <div className="text-center mb-4">
              <div className="text-4xl mb-2">👑</div>
              <h2 className="text-xl font-bold text-yellow-300">כניסת מנהל</h2>
              <p className="text-slate-400 text-sm mt-1">
                {allSelected
                  ? "🎉 כולם בחרו! ניתן לחשוף עכשיו"
                  : `עוד ${game.players.length - selectedCount} שחקנים לא בחרו`}
              </p>
            </div>
            <input
              type="password"
              value={adminCodeInput}
              onChange={(e) => setAdminCodeInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleReveal()}
              placeholder="קוד מנהל"
              autoFocus
              className="w-full bg-slate-800 border border-slate-600 rounded-xl px-4 py-3 text-white text-center text-lg placeholder-slate-600 focus:outline-none focus:border-yellow-400 mb-3 tracking-widest"
            />
            {adminError && (
              <p className="text-red-400 text-sm mb-3 text-center">{adminError}</p>
            )}
            <div className="flex gap-3">
              <button
                onClick={() => setShowAdminModal(false)}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-xl transition-colors"
              >
                ביטול
              </button>
              <button
                onClick={handleReveal}
                disabled={revealing}
                className="flex-1 bg-yellow-700 hover:bg-yellow-600 disabled:opacity-50 text-white font-bold py-3 rounded-xl transition-colors"
              >
                {revealing ? "חושף..." : "🌟 חשוף הכל!"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
