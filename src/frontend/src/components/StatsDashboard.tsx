import {
  BarChart3,
  Clock,
  TrendingDown,
  TrendingUp,
  Trophy,
} from "lucide-react";
import type { BetStats } from "../types/bet";

interface StatsDashboardProps {
  stats: BetStats;
}

export function StatsDashboard({ stats }: StatsDashboardProps) {
  const pnlPositive = stats.pnl >= 0;

  return (
    <div
      className="grid grid-cols-2 lg:grid-cols-4 gap-3"
      data-ocid="stats.section"
    >
      <div
        className="stat-card flex items-start gap-3"
        data-ocid="stats.total_bets.card"
      >
        <div className="mt-0.5 text-primary">
          <BarChart3 size={18} />
        </div>
        <div>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
            Total Bets
          </p>
          <p className="font-display text-2xl font-bold mt-0.5">
            {stats.totalBets}
          </p>
        </div>
      </div>

      <div
        className="stat-card flex items-start gap-3"
        data-ocid="stats.win_rate.card"
      >
        <div className="mt-0.5 text-[oklch(var(--success))]">
          <Trophy size={18} />
        </div>
        <div>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
            Win Rate
          </p>
          <p className="font-display text-2xl font-bold mt-0.5">
            {stats.totalBets > 0 ? `${stats.winRate}%` : "—"}
          </p>
        </div>
      </div>

      <div
        className="stat-card flex items-start gap-3"
        data-ocid="stats.pnl.card"
      >
        <div
          className={`mt-0.5 ${pnlPositive ? "text-[oklch(var(--success))]" : "text-destructive"}`}
        >
          {pnlPositive ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
        </div>
        <div>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
            P&amp;L
          </p>
          <p
            className={`font-display text-2xl font-bold mt-0.5 ${
              pnlPositive ? "text-[oklch(var(--success))]" : "text-destructive"
            }`}
          >
            {pnlPositive ? "+" : ""}${Math.abs(stats.pnl).toFixed(2)}
          </p>
        </div>
      </div>

      <div
        className="stat-card flex items-start gap-3"
        data-ocid="stats.pending.card"
      >
        <div className="mt-0.5 text-[oklch(var(--warning))]">
          <Clock size={18} />
        </div>
        <div>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
            Pending
          </p>
          <p className="font-display text-2xl font-bold mt-0.5">
            {stats.pending}
          </p>
        </div>
      </div>
    </div>
  );
}
