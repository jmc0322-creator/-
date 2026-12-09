"use client";

import { Star } from "lucide-react";
import { cx } from "@/lib/format";

export function StarRating({
  value,
  onChange,
  label,
}: {
  value: number;
  onChange: (v: number) => void;
  label: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm text-zinc-300">{label}</span>
      <div role="radiogroup" aria-label={label} className="flex">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={`${n}점`}
            onClick={() => onChange(n)}
            className="grid h-9 w-8 place-items-center rounded-md"
          >
            <Star
              className={cx(
                "h-5 w-5 transition",
                n <= value ? "fill-volt text-volt" : "text-zinc-600 hover:text-zinc-400",
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
