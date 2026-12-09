"use client";

import { useEffect, useRef, useState } from "react";
import type { Mouse } from "@/data/mice";
import { fmtMm, cx } from "@/lib/format";
import { MouseSilhouette } from "./MouseSilhouette";

/**
 * 실제 제품 PNG(public/images/mice/[id].png)가 있으면 표시하고,
 * 없거나 로드에 실패하면 다크 스튜디오 + 탑다운 실루엣/스펙 폴백을 보여준다.
 */
export function MouseImage({ mouse, compact = false }: { mouse: Mouse; compact?: boolean }) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // 하이드레이션 이전에 이미 로드가 끝난 경우 처리
    const el = imgRef.current;
    if (el?.complete && el.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <div
      className={cx(
        "relative overflow-hidden rounded-xl border border-line",
        "bg-[radial-gradient(120%_90%_at_50%_0%,#222838_0%,#11141b_55%,#0b0d12_100%)]",
        compact ? "h-24 w-24 shrink-0" : "aspect-[4/3] w-full",
      )}
    >
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <MouseSilhouette mouse={mouse} className={compact ? "h-20" : "h-[78%]"} />
          {!compact && (
            <>
              <span className="num absolute left-3 top-3 text-[11px] text-electric/80">
                L {fmtMm(mouse.dimensions.length)}mm
              </span>
              <span className="num absolute bottom-3 left-3 text-[11px] text-zinc-500">
                W {fmtMm(mouse.dimensions.width)} · H {fmtMm(mouse.dimensions.height)}mm
              </span>
              <span className="absolute bottom-3 right-3 text-[11px] text-zinc-500">
                {mouse.shape === "ergo" ? "비대칭" : "대칭"} · {mouse.hump === "back" ? "후방" : mouse.hump === "front" ? "전방" : "중앙"} 등
              </span>
            </>
          )}
        </div>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={mouse.imagePath}
        alt={`${mouse.brand} ${mouse.name}`}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(false)}
        className={cx(
          "absolute inset-0 h-full w-full object-contain p-3 transition-opacity duration-300",
          loaded ? "opacity-100" : "opacity-0",
        )}
      />
    </div>
  );
}
