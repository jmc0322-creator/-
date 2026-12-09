"use client";

import { Check, Plus, Sparkles, Trophy } from "lucide-react";
import type { MatchResult } from "@/lib/matcher";
import { cx, fmtMm, fmtWon } from "@/lib/format";
import { MouseImage } from "./MouseImage";

export function MatchBadge({ score }: { score: number }) {
  return (
    <span className="num inline-flex items-center gap-1 rounded-full bg-volt px-2.5 py-1 text-xs font-bold text-black">
      {score}% 일치
    </span>
  );
}

export function MouseCard({
  result,
  rank,
  inKit,
  onToggle,
}: {
  result: MatchResult;
  rank: number;
  inKit: boolean;
  onToggle: () => void;
}) {
  const { mouse, score, reason, badges } = result;
  return (
    <article
      className={cx(
        "card flex flex-col gap-3 p-3.5 transition",
        inKit ? "border-volt/60 shadow-[0_0_0_1px_rgba(200,255,0,0.25)]" : "hover:border-[#323a4d]",
      )}
    >
      <div className="relative">
        <MouseImage mouse={mouse} />
        <div className="absolute left-2.5 top-2.5 flex items-center gap-1.5">
          <MatchBadge score={score} />
        </div>
        <span className="num absolute right-2.5 top-2.5 rounded-full border border-line bg-bg/80 px-2 py-0.5 text-[11px] text-zinc-400">
          #{rank}
        </span>
      </div>

      <div className="flex items-start justify-between gap-2 px-0.5">
        <div className="min-w-0">
          <p className="text-xs text-muted">{mouse.brand}</p>
          <h3 className="truncate text-[17px] font-bold tracking-tight">{mouse.name}</h3>
        </div>
        <p className="num shrink-0 pt-4 text-[15px] font-semibold">{fmtWon(mouse.price)}</p>
      </div>

      <dl className="num grid grid-cols-3 gap-1.5 text-center">
        {[
          ["무게", `${mouse.weight}g`],
          ["길이×너비", `${fmtMm(mouse.dimensions.length)}×${fmtMm(mouse.dimensions.width)}`],
          ["높이", `${fmtMm(mouse.dimensions.height)}mm`],
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg bg-bg/60 px-1 py-1.5">
            <dt className="text-[10.5px] text-muted">{k}</dt>
            <dd className="text-[13px] font-semibold">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap gap-1.5">
        {badges.map((b) => (
          <span
            key={b}
            className={cx(
              "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold",
              b === "예산 초과"
                ? "bg-coral/12 text-coral"
                : b === "베스트 핏"
                  ? "bg-volt/12 text-volt"
                  : "bg-white/6 text-zinc-200",
            )}
          >
            {b === "베스트 핏" && <Trophy className="h-3 w-3" />}
            {b}
          </span>
        ))}
        {mouse.proPlayers.map((p) => (
          <span key={p} className="rounded-md border border-electric/30 px-2 py-0.5 text-[11px] text-electric">
            PRO · {p}
          </span>
        ))}
      </div>

      <p className="flex gap-1.5 rounded-lg bg-surface-2 px-3 py-2.5 text-[13px] leading-snug text-zinc-200">
        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-volt" />
        <span>{reason}</span>
      </p>

      <button
        type="button"
        onClick={onToggle}
        aria-pressed={inKit}
        className={cx(
          "mt-auto flex h-11 items-center justify-center gap-1.5 rounded-xl text-sm font-semibold transition",
          inKit
            ? "bg-volt/15 text-volt ring-1 ring-volt/50"
            : "border border-line bg-bg text-zinc-100 hover:border-volt/50",
        )}
      >
        {inKit ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        {inKit ? "키트에 담김" : "목업 키트에 담기"}
      </button>
    </article>
  );
}
