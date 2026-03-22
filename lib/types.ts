export type Difficulty = "green" | "yellow" | "red";

export type Expansion =
  | "base"
  | "incursion"
  | "conflict"
  | "alliance"
  | "dominion"
  | "storm"
  | "odyssey";

export interface Alien {
  id: string;
  name: string;
  expansion: Expansion;
  difficulty: Difficulty;
  power: string;
  flavorText?: string;
}

export interface Player {
  id: string;
  name: string;
  code: string;
  assignedAliens: string[]; // 3 alien IDs
  selectedAlien: string | null;
  hasSelected: boolean;
}

export interface Game {
  id: string;
  code: string; // 6-char join code
  adminCode: string; // admin access code
  status: "selecting" | "revealed";
  expansions: Expansion[];
  difficulties: Difficulty[];
  players: Player[];
  createdAt: number;
}
