// Session storage utilities for persisting player login across navigation
// sessionStorage lasts until the browser tab is closed

const SESSION_KEY_PREFIX = "ce_player_";
const ADMIN_KEY_PREFIX = "ce_admin_";

export interface PlayerSession {
  playerId: string;
  playerName: string;
}

export function savePlayerSession(gameCode: string, session: PlayerSession): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(SESSION_KEY_PREFIX + gameCode, JSON.stringify(session));
}

export function getPlayerSession(gameCode: string): PlayerSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(SESSION_KEY_PREFIX + gameCode);
    if (!raw) return null;
    return JSON.parse(raw) as PlayerSession;
  } catch {
    return null;
  }
}

export function clearPlayerSession(gameCode: string): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(SESSION_KEY_PREFIX + gameCode);
}

export function saveAdminSession(gameCode: string, adminCode: string): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(ADMIN_KEY_PREFIX + gameCode, adminCode);
}

export function getAdminSession(gameCode: string): string | null {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem(ADMIN_KEY_PREFIX + gameCode);
}
