export type BetType = "prop" | "spread" | "total" | "moneyline" | "unknown";
export type ResultType = "pending" | "win" | "loss" | "push";

export interface Bet {
  id: string;
  description: string;
  betType: BetType;
  player: string | null;
  team: string | null;
  line: string | null;
  odds: number;
  stake: number;
  result: ResultType;
  createdAt: number;
}

export interface BetStats {
  totalBets: number;
  wins: number;
  losses: number;
  pushes: number;
  pending: number;
  winRate: number;
  pnl: number;
}

export interface ParsedBetLine {
  raw: string;
  bet: Omit<Bet, "id" | "createdAt"> | null;
  error: string | null;
}
