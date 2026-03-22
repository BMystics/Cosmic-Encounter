import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  onSnapshot,
  collection,
  query,
  where,
  getDocs,
  arrayUnion,
} from "firebase/firestore";
import { db } from "./firebase";
import { Game, Player, Expansion, Difficulty } from "./types";
import { getAliensForGame } from "./aliens";
import { v4 as uuidv4 } from "uuid";

function generateCode(length: number = 6): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < length; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

function assignAliens(
  players: Omit<Player, "assignedAliens" | "selectedAlien" | "hasSelected">[],
  expansions: Expansion[],
  difficulties: Difficulty[]
): Player[] {
  const pool = getAliensForGame(expansions, difficulties);
  const shuffled = [...pool].sort(() => Math.random() - 0.5);

  const result: Player[] = [];
  let alienIndex = 0;

  for (const p of players) {
    const assigned: string[] = [];
    for (let i = 0; i < 3; i++) {
      if (alienIndex < shuffled.length) {
        assigned.push(shuffled[alienIndex].id);
        alienIndex++;
      }
    }
    result.push({
      ...p,
      assignedAliens: assigned,
      selectedAlien: null,
      hasSelected: false,
    });
  }
  return result;
}

export async function createGame(params: {
  expansions: Expansion[];
  difficulties: Difficulty[];
  players: { name: string; code: string }[];
  adminCode: string;
}): Promise<string> {
  const gameCode = generateCode(6);
  const gameId = uuidv4();

  const basePlayers = params.players.map((p) => ({
    id: uuidv4(),
    name: p.name,
    code: p.code,
  }));

  const players = assignAliens(basePlayers, params.expansions, params.difficulties);

  const game: Game = {
    id: gameId,
    code: gameCode,
    adminCode: params.adminCode,
    status: "selecting",
    expansions: params.expansions,
    difficulties: params.difficulties,
    players,
    createdAt: Date.now(),
  };

  await setDoc(doc(db, "games", gameCode), game);
  return gameCode;
}

export async function getGameByCode(code: string): Promise<Game | null> {
  const ref = doc(db, "games", code.toUpperCase());
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return snap.data() as Game;
}

export function subscribeToGame(
  code: string,
  callback: (game: Game | null) => void
): () => void {
  const ref = doc(db, "games", code.toUpperCase());
  return onSnapshot(ref, (snap) => {
    if (!snap.exists()) {
      callback(null);
    } else {
      callback(snap.data() as Game);
    }
  });
}

export async function selectAlien(
  gameCode: string,
  playerId: string,
  alienId: string
): Promise<void> {
  const ref = doc(db, "games", gameCode.toUpperCase());
  const snap = await getDoc(ref);
  if (!snap.exists()) throw new Error("Game not found");

  const game = snap.data() as Game;
  const updatedPlayers = game.players.map((p) =>
    p.id === playerId
      ? { ...p, selectedAlien: alienId, hasSelected: true }
      : p
  );

  await updateDoc(ref, { players: updatedPlayers });
}

export async function revealGame(gameCode: string): Promise<void> {
  const ref = doc(db, "games", gameCode.toUpperCase());
  await updateDoc(ref, { status: "revealed" });
}
