import { useCallback } from "react";
import type {
  Bet,
  BetStats,
  BetType,
  ParsedBetLine,
  ResultType,
} from "../types/bet";
import { useLocalStorage } from "./useLocalStorage";

const STORAGE_KEY = "nba-bets";

function calcPnl(bet: Bet): number {
  if (bet.result === "pending" || bet.result === "push") return 0;
  if (bet.result === "loss") return -bet.stake;
  if (bet.odds >= 0) return (bet.odds / 100) * bet.stake;
  return (100 / Math.abs(bet.odds)) * bet.stake;
}

const NBA_TEAMS = [
  "Lakers",
  "Celtics",
  "Warriors",
  "Heat",
  "Bulls",
  "Knicks",
  "Nets",
  "Bucks",
  "Nuggets",
  "Suns",
  "76ers",
  "Clippers",
  "Spurs",
  "Mavs",
  "Mavericks",
  "Rockets",
  "Raptors",
  "Pacers",
  "Pistons",
  "Cavaliers",
  "Thunder",
  "Blazers",
  "Kings",
  "Grizzlies",
  "Pelicans",
  "Wizards",
  "Hornets",
  "Magic",
  "Timberwolves",
  "Jazz",
  "Hawks",
  "Wolves",
  "Trail Blazers",
];

export function parseBetLine(raw: string): ParsedBetLine {
  const trimmed = raw.trim();
  if (!trimmed) return { raw, bet: null, error: "Empty line" };

  // Extract American odds: -110, +150 (must be 3-4 digits after sign)
  const oddsMatch = trimmed.match(/([+-]\d{3,4})(?:\s|$)/);
  if (!oddsMatch)
    return {
      raw,
      bet: null,
      error: "Could not parse odds (e.g. -110 or +150)",
    };
  const odds = Number.parseInt(oddsMatch[1], 10);

  // Extract stake: $50, $100.50
  const stakeMatch = trimmed.match(/\$(\d+(?:\.\d+)?)/);
  if (!stakeMatch)
    return { raw, bet: null, error: "Could not parse stake (e.g. $50)" };
  const stake = Number.parseFloat(stakeMatch[1]);

  // Detect bet type
  const lower = trimmed.toLowerCase();
  let betType: BetType = "unknown";
  if (
    /\bpts?\b|\breb\b|\bast\b|\bstl\b|\bblk\b|\bthree\b|\b3pm\b|\bpra\b|\bpoints\b|\bassists\b|\brebounds\b/.test(
      lower,
    )
  ) {
    betType = "prop";
  } else if (
    /\b(over|under|total|o\/u)\b/.test(lower) &&
    !/\b(pts?|reb|ast|blk|stl|threes)\b/.test(lower)
  ) {
    betType = "total";
  } else if (/\bml\b|\bmoneyline\b|\bmoney line\b|\bto win\b/.test(lower)) {
    betType = "moneyline";
  } else if (/\bspread\b|\bcover\b|[+-]\d+\.5/.test(lower)) {
    betType = "spread";
  } else if (/\bover\b|\bunder\b/.test(lower)) {
    betType = "prop";
  }

  // Extract player (leading capitalized words before over/under/line)
  const playerMatch = trimmed.match(
    /^([A-Z][a-z]+(?: [A-Z][a-z]+){1,2})\s+(?:over|under|o\b|u\b)/i,
  );
  const player = playerMatch ? playerMatch[1] : null;

  // Extract team
  const foundTeam =
    NBA_TEAMS.find((t) => trimmed.toLowerCase().includes(t.toLowerCase())) ??
    null;

  // Extract line: "over 25.5", "under 8", "-4.5", "+7.5"
  const ouMatch = trimmed.match(/\b(over|under)\s+([\d.]+)/i);
  const spreadMatch = trimmed.match(/([+-]\d+(?:\.\d+)?)\s+(?=[+-]\d{3,4})/);
  const line = ouMatch
    ? `${ouMatch[1]} ${ouMatch[2]}`
    : spreadMatch
      ? spreadMatch[1]
      : null;

  // Build description (strip odds and stake tokens for cleaner display)
  const description = trimmed
    .replace(/[+-]\d{3,4}(?=\s|$)/, "")
    .replace(/\$\d+(?:\.\d+)?/, "")
    .trim()
    .replace(/\s+/g, " ");

  return {
    raw,
    bet: {
      description:
        description.length > 120 ? description.slice(0, 120) : description,
      betType,
      player,
      team: foundTeam,
      line,
      odds,
      stake,
      result: "pending",
    },
    error: null,
  };
}

export function useBets() {
  const [bets, setBets] = useLocalStorage<Bet[]>(STORAGE_KEY, []);

  const addBets = useCallback(
    (parsed: ParsedBetLine[]) => {
      const created: Bet[] = parsed
        .filter((p) => p.bet !== null)
        .map((p) => ({
          ...(p.bet as Omit<Bet, "id" | "createdAt">),
          id: crypto.randomUUID(),
          createdAt: Date.now(),
        }));
      setBets((prev) => [...created, ...prev]);
    },
    [setBets],
  );

  const updateResult = useCallback(
    (id: string, result: ResultType) => {
      setBets((prev) => prev.map((b) => (b.id === id ? { ...b, result } : b)));
    },
    [setBets],
  );

  const deleteBet = useCallback(
    (id: string) => {
      setBets((prev) => prev.filter((b) => b.id !== id));
    },
    [setBets],
  );

  const stats = bets.reduce<BetStats>(
    (acc, bet) => {
      acc.totalBets++;
      if (bet.result === "win") acc.wins++;
      else if (bet.result === "loss") acc.losses++;
      else if (bet.result === "push") acc.pushes++;
      else acc.pending++;
      acc.pnl += calcPnl(bet);
      return acc;
    },
    {
      totalBets: 0,
      wins: 0,
      losses: 0,
      pushes: 0,
      pending: 0,
      winRate: 0,
      pnl: 0,
    },
  );

  const resolved = stats.wins + stats.losses;
  stats.winRate = resolved > 0 ? Math.round((stats.wins / resolved) * 100) : 0;

  return { bets, addBets, updateResult, deleteBet, stats };
}
