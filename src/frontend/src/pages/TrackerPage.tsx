import { useState } from "react";
import { BetCard } from "../components/BetCard";
import { PasteInput } from "../components/PasteInput";
import { StatsDashboard } from "../components/StatsDashboard";
import { useBets } from "../hooks/useBets";
import type { ParsedBetLine, ResultType } from "../types/bet";

type FilterTab = "all" | "pending" | "win" | "loss";

const TABS: { value: FilterTab; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "win", label: "Wins" },
  { value: "loss", label: "Losses" },
];

function matchesFilter(result: ResultType, tab: FilterTab): boolean {
  if (tab === "all") return true;
  return result === tab;
}

export function TrackerPage() {
  const { bets, addBets, updateResult, deleteBet, stats } = useBets();
  const [filter, setFilter] = useState<FilterTab>("all");

  const filtered = bets.filter((b) => matchesFilter(b.result, filter));

  const tabCounts: Record<FilterTab, number> = {
    all: bets.length,
    pending: bets.filter((b) => b.result === "pending").length,
    win: bets.filter((b) => b.result === "win").length,
    loss: bets.filter((b) => b.result === "loss").length,
  };

  return (
    <div className="space-y-6" data-ocid="tracker.page">
      {/* Stats */}
      <StatsDashboard stats={stats} />

      {/* Paste input */}
      <PasteInput onAddBets={addBets} />

      {/* Filter tabs */}
      <div>
        <div
          className="flex items-center gap-0 border-b border-border"
          data-ocid="bets.filter.tabs"
        >
          {TABS.map((tab) => (
            <button
              type="button"
              key={tab.value}
              onClick={() => setFilter(tab.value)}
              className={`filter-tab flex items-center gap-1.5 ${filter === tab.value ? "filter-tab-active" : ""}`}
              data-ocid={`bets.tab.${tab.value}`}
            >
              {tab.label}
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                  filter === tab.value
                    ? "bg-primary/20 text-primary"
                    : "bg-muted/60 text-muted-foreground"
                }`}
              >
                {tabCounts[tab.value]}
              </span>
            </button>
          ))}
        </div>

        {/* Bet list */}
        {filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-16 text-center"
            data-ocid="bets.empty_state"
          >
            <p className="text-4xl mb-3">🏀</p>
            <p className="text-sm font-medium text-foreground mb-1">
              {filter === "all" ? "No bets yet" : `No ${tab_label(filter)} yet`}
            </p>
            <p className="text-xs text-muted-foreground max-w-xs">
              {filter === "all"
                ? "Paste your bet lines above to get started."
                : "Mark bets from the list to see them here."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 mt-4">
            {filtered.map((bet, i) => (
              <BetCard
                key={bet.id}
                bet={bet}
                index={i + 1}
                onUpdateResult={updateResult}
                onDelete={deleteBet}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function tab_label(filter: FilterTab): string {
  if (filter === "win") return "wins";
  if (filter === "loss") return "losses";
  return "pending bets";
}
