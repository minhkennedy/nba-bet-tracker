import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { AlertCircle, CheckCircle, XCircle } from "lucide-react";
import { useState } from "react";
import { parseBetLine } from "../hooks/useBets";
import type { ParsedBetLine } from "../types/bet";

interface PasteInputProps {
  onAddBets: (parsed: ParsedBetLine[]) => void;
}

export function PasteInput({ onAddBets }: PasteInputProps) {
  const [text, setText] = useState("");
  const [preview, setPreview] = useState<ParsedBetLine[] | null>(null);

  const handleParse = () => {
    const lines = text.split("\n").filter((l) => l.trim());
    if (!lines.length) return;
    setPreview(lines.map(parseBetLine));
  };

  const handleConfirm = () => {
    if (!preview) return;
    onAddBets(preview);
    setText("");
    setPreview(null);
  };

  const handleCancel = () => setPreview(null);

  const validCount = preview?.filter((p) => p.bet !== null).length ?? 0;
  const failCount = preview?.filter((p) => p.bet === null).length ?? 0;

  return (
    <div
      className="bg-card border border-border rounded-lg p-4 space-y-3"
      data-ocid="paste.section"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-foreground">Paste Bets</h2>
        <span className="text-xs text-muted-foreground">One bet per line</span>
      </div>

      <Textarea
        placeholder={
          "LeBron over 25.5 pts -110 $50\nLakers -4.5 vs Celtics -110 $100\nWarriors ML +130 $75"
        }
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          if (preview) setPreview(null);
        }}
        className="min-h-[88px] font-mono text-xs bg-background border-border resize-y"
        data-ocid="paste.textarea"
      />

      {!preview && (
        <div className="flex justify-end">
          <Button
            variant="outline"
            size="sm"
            disabled={!text.trim()}
            onClick={handleParse}
            data-ocid="paste.preview_button"
          >
            Parse Preview
          </Button>
        </div>
      )}

      {preview && (
        <div data-ocid="paste.preview_panel" className="space-y-2">
          {/* Summary */}
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1 text-[oklch(var(--success))]">
              <CheckCircle className="w-3.5 h-3.5" />
              {validCount} ready
            </span>
            {failCount > 0 && (
              <span className="flex items-center gap-1 text-destructive">
                <XCircle className="w-3.5 h-3.5" />
                {failCount} failed
              </span>
            )}
          </div>

          {/* Preview rows */}
          <div className="flex flex-col gap-1.5 max-h-44 overflow-y-auto">
            {preview.map((p, i) => (
              <div
                key={p.raw + String(i)}
                data-ocid={`paste.preview_item.${i + 1}`}
                className={`flex items-start gap-2 text-xs px-2.5 py-1.5 rounded border ${
                  p.bet
                    ? "bg-[oklch(var(--success)/0.08)] border-[oklch(var(--success)/0.25)]"
                    : "bg-destructive/10 border-destructive/25"
                }`}
              >
                {p.bet ? (
                  <CheckCircle className="w-3 h-3 mt-0.5 shrink-0 text-[oklch(var(--success))]" />
                ) : (
                  <AlertCircle className="w-3 h-3 mt-0.5 shrink-0 text-destructive" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-foreground truncate">{p.raw}</p>
                  {p.error && (
                    <p className="text-destructive mt-0.5">{p.error}</p>
                  )}
                  {p.bet && (
                    <p className="text-muted-foreground mt-0.5 font-mono">
                      {p.bet.betType} · {p.bet.odds >= 0 ? "+" : ""}
                      {p.bet.odds} · ${p.bet.stake}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 justify-end pt-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCancel}
              data-ocid="paste.cancel_button"
            >
              Cancel
            </Button>
            <Button
              size="sm"
              disabled={validCount === 0}
              onClick={handleConfirm}
              data-ocid="paste.add_button"
            >
              Add {validCount} Bet{validCount !== 1 ? "s" : ""}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
