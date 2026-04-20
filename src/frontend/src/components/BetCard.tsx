import { ChevronDown, ChevronUp, Trash2 } from "lucide-react";
import { useState } from "react";
import type { Bet, ResultType } from "../types/bet";

interface BetCardProps {
  bet: Bet;
  index: number;
  onUpdateResult: (id: string, result: ResultType) => void;
  onDelete: (id: string) => void;
}

const RESULT_LABELS: Record<ResultType, string> = {
  pending: "Pending",
  win: "Win",
  loss: "Loss",
  push: "Push",
};

const STATUS_CLASS: Record<ResultType, string> = {
  pending: "status-pending",
  win: "status-win",
  loss: "status-loss",
  push: "status-push",
};

const BET_TYPE_LABELS: Record<string, string> = {
  prop: "Prop",
  spread: "Spread",
  total: "Total",
  moneyline: "ML",
  unknown: "Bet",
};

const RESULT_ACTIONS: {
  result: ResultType;
  label: string;
  activeClass: string;
  idleClass: string;
}[] = [
  {
    result: "win",
    label: "Win",
    activeClass:
      "border-[oklch(var(--success))] bg-[oklch(var(--success)/0.2)] text-[oklch(var(--success))]",
    idleClass:
      "border-border text-muted-foreground hover:border-[oklch(var(--success)/0.5)] hover:text-[oklch(var(--success))]",
  },
  {
    result: "loss",
    label: "Loss",
    activeClass: "border-destructive bg-destructive/20 text-destructive",
    idleClass:
      "border-border text-muted-foreground hover:border-destructive/50 hover:text-destructive",
  },
  {
    result: "push",
    label: "Push",
    activeClass: "border-primary bg-primary/20 text-primary",
    idleClass:
      "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground",
  },
  {
    result: "pending",
    label: "Reset",
    activeClass: "border-muted-foreground bg-muted/40 text-muted-foreground",
    idleClass: "border-border text-muted-foreground hover:bg-muted/60",
  },
];

export function BetCard({
  bet,
  index,
  onUpdateResult,
  onDelete,
}: BetCardProps) {
  const [expanded, setExpanded] = useState(false);
  const oddsStr = bet.odds >= 0 ? `+${bet.odds}` : `${bet.odds}`;

  const handleDelete = () => {
    if (window.confirm(`Delete this bet?\n"${bet.description}"`)) {
      onDelete(bet.id);
    }
  };

  return (
    <div
      className="bet-card group flex flex-col gap-2"
      data-ocid={`bets.item.${index}`}
    >
      {/* Top row: status chip + type badge + delete */}
      <div className="flex items-start justify-between gap-2">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="flex items-center gap-1 transition-smooth hover:opacity-80"
          aria-label="Toggle result selector"
          data-ocid={`bets.result_toggle.${index}`}
        >
          <span className={STATUS_CLASS[bet.result]}>
            {RESULT_LABELS[bet.result]}
          </span>
          {expanded ? (
            <ChevronUp className="w-3 h-3 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-3 h-3 text-muted-foreground" />
          )}
        </button>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground bg-muted/60 px-1.5 py-0.5 rounded">
            {BET_TYPE_LABELS[bet.betType] ?? "Bet"}
          </span>
          <button
            type="button"
            onClick={handleDelete}
            className="opacity-0 group-hover:opacity-100 transition-smooth text-muted-foreground hover:text-destructive p-0.5"
            aria-label="Delete bet"
            data-ocid={`bets.delete_button.${index}`}
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm font-medium leading-snug text-foreground line-clamp-2">
        {bet.description}
      </p>

      {/* Meta row */}
      <p className="text-xs text-muted-foreground font-mono">
        {oddsStr} · ${bet.stake} stake{bet.line ? ` · ${bet.line}` : ""}
      </p>

      {/* Inline result selector */}
      {expanded && (
        <div
          className="flex items-center gap-1.5 flex-wrap pt-2 border-t border-border"
          data-ocid={`bets.result_selector.${index}`}
        >
          <span className="text-xs text-muted-foreground mr-0.5">Mark:</span>
          {RESULT_ACTIONS.filter((ra) => ra.result !== bet.result).map((ra) => (
            <button
              key={ra.result}
              type="button"
              onClick={() => {
                onUpdateResult(bet.id, ra.result);
                setExpanded(false);
              }}
              className={`text-xs border rounded px-2 py-0.5 transition-smooth ${ra.idleClass}`}
              data-ocid={`bets.${ra.result}_button.${index}`}
            >
              {ra.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
