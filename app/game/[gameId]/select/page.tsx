"use client";

import { useState, useEffect } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import { subscribeToGame, selectAlien } from "@/lib/gameService";
import { getAlienById } from "@/lib/aliens";
import { Game, Player, Alien } from "@/lib/types";
import { getPlayerSession, clearPlayerSession } from "@/lib/session";
import AlienPortrait from "@/components/AlienPortrait";

const DIFFICULTY_LABELS: Record<string, string> = {
  green: "קל",
  yellow: "בינוני",
  red: "קשה",
};
const DIFFICULTY_COLORS: Record<string, string> = {
  green: "text-green-400",
  yellow: "text-yellow-400",
  red: "text-red-400",
};
const DIFFICULTY_BORDER: Record<string, string> = {
  green: "border-green-500/60",
  yellow: "border-yellow-500/60",
  red: "border-red-500/60",
};
const DIFFICULTY_BORDER_SELECTED: Record<string, string> = {
  green: "border-green-400",
  yellow: "border-yellow-400",
  red: "border-red-400",
};
const EXPANSION_LABELS: Record<string, string> = {
  base: "Base Game",
  incursion: "Cosmic Incursion",
  conflict: "Cosmic Conflict",
  alliance: "Cosmic Alliance",
  dominion: "Cosmic Dominion",
  storm: "Cosmic Storm",
  odyssey: "Cosmic Odyssey",
};

function AlienCard({
  alien,
  selected,
  expanded,
  onToggleExpand,
  onSelect,
  disabled,
}: {
  alien: Alien;
  selected: boolean;
  expanded: boolean;
  onToggleExpand: () => void;
  onSelect: () => void;
  disabled: boolean;
}) {
  const border = selected
    ? DIFFICULTY_BORDER_SELECTED[alien.difficulty]
    : DIFFICULTY_BORDER[alien.difficulty];

  const glowStyle = selected
    ? {
        boxShadow:
          alien.difficulty === "green"
            ? "0 0 20px rgba(74, 222, 128, 0.25)"
            : alien.difficulty === "yellow"
            ? "0 0 20px rgba(250, 204, 21, 0.25)"
            : "0 0 20px rgba(248, 113, 113, 0.25)",
      }
    : {};

  return (
    <div
      className={`rounded-2xl border-2 overflow-hidden transition-all duration-300 ${border} ${
        selected ? "scale-[1.01]" : ""
      }`}
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #0a0a1a 100%)",
        ...glowStyle,
      }}
    >
      {/* Top section: portrait + name */}
      <button className="w-full" onClick={onToggleExpand}>
        <div className="flex items-center gap-4 p-4">
          {/* Portrait */}
          <div className="shrink-0">
            <AlienPortrait alien={alien} size="md" />
          </div>

          {/* Info */}
          <div className="flex-1 text-right min-w-0">
            <div className="flex items-center justify-end gap-2 mb-1">
              <span
                className={`text-xs font-bold px-2 py-0.5 rounded-full border ${DIFFICULTY_COLORS[alien.difficulty]}`}
                style={{
                  borderColor:
                    alien.difficulty === "green"
                      ? "#16a34a"
                      : alien.difficulty === "yellow"
                      ? "#ca8a04"
                      : "#dc2626",
                  background:
                    alien.difficulty === "green"
                      ? "rgba(22,163,74,0.1)"
                      : alien.difficulty === "yellow"
                      ? "rgba(202,138,4,0.1)"
                      : "rgba(220,38,38,0.1)",
                }}
              >
                {DIFFICULTY_LABELS[alien.difficulty]}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-white leading-tight">{alien.name}</h3>
            <p className="text-slate-500 text-xs mt-0.5">{EXPANSION_LABELS[alien.expansion]}</p>

            {/* Preview of power (first 60 chars) */}
            {!expanded && (
              <p className="text-slate-400 text-xs mt-1 line-clamp-2 leading-relaxed">
                {alien.power.substring(0, 80)}...
              </p>
            )}
          </div>

          {/* Expand toggle */}
          <div className={`text-slate-400 text-xs shrink-0 transition-transform ${expanded ? "rotate-180" : ""}`}>
            ▼
          </div>
        </div>
      </button>

      {/* Expanded power description */}
      {expanded && (
        <div className="px-4 pb-4 border-t border-slate-800">
          <div className="pt-3 rounded-lg">
            <p className="text-slate-300 text-sm leading-relaxed text-right" dir="ltr">
              <span className="font-semibold text-white">Power: </span>
              {alien.power}
            </p>
            {alien.flavorText && (
              <p className="text-slate-500 text-xs italic mt-3 text-right border-t border-slate-800 pt-2">
                &ldquo;{alien.flavorText}&rdquo;
              </p>
            )}
          </div>
        </div>
      )}

      {/* Select button */}
      {!disabled && (
        <div className="px-4 pb-4">
          <button
            onClick={onSelect}
            className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${
              selected
                ? `${
                    alien.difficulty === "green"
                      ? "bg-green-700 hover:bg-green-600"
                      : alien.difficulty === "yellow"
                      ? "bg-yellow-700 hover:bg-yellow-600"
                      : "bg-red-700 hover:bg-red-600"
                  } text-white`
                : "bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
            }`}
          >
            {selected ? "✓ נבחר" : "בחר גזע זה"}
          </button>
        </div>
      )}
    </div>
  );
}

export default function SelectAlienPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const gameId = params.gameId as string;
  const playerId = searchParams.get("player") || "";

  const [game, setGame] = useState<Game | null>(null);
  const [player, setPlayer] = useState<Player | null>(null);
  const [aliens, setAliens] = useState<Alien[]>([]);
  const [expandedAlien, setExpandedAlien] = useState<string | null>(null);
  const [chosenAlien, setChosenAlien] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [unauthorized, setUnauthorized] = useState(false);

  useEffect(() => {
    if (!playerId) {
      router.replace(`/game/${gameId}`);
      return;
    }

    // Verify session
    const session = getPlayerSession(gameId);
    if (!session || session.playerId !== playerId) {
      setUnauthorized(true);
      setLoading(false);
      return;
    }

    const unsubscribe = subscribeToGame(gameId, (g) => {
      setLoading(false);
      if (!g) return;
      setGame(g);
      const p = g.players.find((pl) => pl.id === playerId);
      if (!p) return;
      setPlayer(p);
      if (p.selectedAlien) setChosenAlien(p.selectedAlien);
      const alienData = p.assignedAliens
        .map((id) => getAlienById(id))
        .filter(Boolean) as Alien[];
      setAliens(alienData);
      // Auto-expand first alien for convenience
      if (alienData.length > 0 && !expandedAlien) {
        setExpandedAlien(alienData[0].id);
      }
    });
    return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameId, playerId]);

  async function handleConfirm() {
    if (!chosenAlien || !player) return;
    setSaving(true);
    try {
      await selectAlien(gameId, player.id, chosenAlien);
      // Clear session after selection
      clearPlayerSession(gameId);
      router.push(`/game/${gameId}`);
    } catch {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl animate-bounce mb-4">👽</div>
          <p className="text-purple-300 animate-pulse">מכין את הגזעים שלך...</p>
        </div>
      </div>
    );
  }

  if (unauthorized) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
        <div className="text-5xl">🔒</div>
        <p className="text-red-400 text-lg text-center">גישה נדחתה</p>
        <p className="text-slate-500 text-sm text-center">יש להיכנס שוב דרך דף המשחק</p>
        <button
          onClick={() => router.push(`/game/${gameId}`)}
          className="mt-2 bg-purple-700 hover:bg-purple-600 text-white font-bold py-3 px-6 rounded-xl transition-colors"
        >
          חזרה למשחק
        </button>
      </div>
    );
  }

  if (!player || aliens.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-red-400">שגיאה בטעינת נתוני השחקן</p>
        <button onClick={() => router.push(`/game/${gameId}`)} className="text-purple-400">
          חזרה
        </button>
      </div>
    );
  }

  const alreadySelected = player.hasSelected;

  return (
    <main className="min-h-screen px-4 py-10">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <button
            onClick={() => router.push(`/game/${gameId}`)}
            className="text-slate-500 hover:text-slate-300 text-sm mb-3 block mx-auto transition-colors"
          >
            ← חזרה למשחק
          </button>
          <div className="text-4xl mb-2">👽</div>
          <h1 className="text-3xl font-bold text-white">{player.name}</h1>
          <p className="text-slate-400 mt-1 text-sm">
            {alreadySelected
              ? "בחרת את הגזע שלך"
              : "3 גזעים נבחרו עבורך – בחר אחד"}
          </p>
        </div>

        {/* Instruction banner */}
        {!alreadySelected && (
          <div className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 mb-6 text-center">
            <p className="text-slate-400 text-xs">
              לחץ על כרטיס ← לקרוא על הכוח &nbsp;|&nbsp; לחץ &quot;בחר גזע זה&quot; לבחירה
            </p>
          </div>
        )}

        {/* Alien cards */}
        <div className="space-y-5 mb-8">
          {aliens.map((alien) => (
            <AlienCard
              key={alien.id}
              alien={alien}
              selected={chosenAlien === alien.id}
              expanded={expandedAlien === alien.id}
              onToggleExpand={() =>
                setExpandedAlien(expandedAlien === alien.id ? null : alien.id)
              }
              onSelect={() => !alreadySelected && setChosenAlien(alien.id)}
              disabled={alreadySelected}
            />
          ))}
        </div>

        {/* Bottom action */}
        {!alreadySelected ? (
          confirming ? (
            <div className="cosmic-card p-5">
              <div className="text-center mb-4">
                <div className="text-3xl mb-2">🛸</div>
                <p className="text-white font-bold text-lg">
                  בחרת: {getAlienById(chosenAlien!)?.name}
                </p>
                <p className="text-red-300 text-sm mt-1">
                  ⚠️ לאחר האישור לא ניתן לשנות!
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setConfirming(false)}
                  className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-xl transition-colors"
                >
                  ← שנה בחירה
                </button>
                <button
                  onClick={handleConfirm}
                  disabled={saving}
                  className="flex-1 bg-green-700 hover:bg-green-600 disabled:opacity-50 text-white font-bold py-3 rounded-xl transition-colors"
                >
                  {saving ? "שומר..." : "✅ אישור סופי!"}
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => chosenAlien && setConfirming(true)}
              disabled={!chosenAlien}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                chosenAlien
                  ? "bg-gradient-to-r from-purple-700 to-teal-700 hover:from-purple-600 hover:to-teal-600 text-white pulse-glow"
                  : "bg-slate-800 text-slate-600 cursor-not-allowed"
              }`}
            >
              {chosenAlien
                ? `אשר: ${getAlienById(chosenAlien)?.name} ✅`
                : "בחרו גזע תחילה"}
            </button>
          )
        ) : (
          <div className="cosmic-card p-6 text-center">
            <div className="text-4xl mb-3">✅</div>
            <p className="text-green-400 font-bold text-lg">הגזע שלך נשמר!</p>
            <p className="text-slate-400 text-sm mt-1">
              {getAlienById(chosenAlien!)?.name ?? ""}
            </p>
            <p className="text-slate-500 text-xs mt-2">חכה לשאר השחקנים...</p>
            <button
              onClick={() => router.push(`/game/${gameId}`)}
              className="mt-4 text-purple-400 hover:text-purple-300 text-sm underline"
            >
              חזרה לדף המשחק
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
