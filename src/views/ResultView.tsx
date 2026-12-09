"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Ruler, RotateCcw } from "lucide-react";
import { describeInput, idealSize, matchMice } from "@/lib/matcher";
import { KIT_MAX, useGripFit } from "@/lib/store";
import { AppLink, useNav } from "@/lib/nav";
import { cx } from "@/lib/format";
import { MouseCard } from "@/components/MouseCard";
import { toast } from "@/components/Toast";
import { PageLoading, EmptyState } from "@/components/States";

type SortKey = "match" | "value" | "light";
const TABS: { id: SortKey; label: string }[] = [
  { id: "match", label: "추천순" },
  { id: "value", label: "가성비순" },
  { id: "light", label: "초경량순" },
];

export function ResultView() {
  const { push } = useNav();
  const hydrated = useGripFit((s) => s.hydrated);
  const diagnosis = useGripFit((s) => s.diagnosis);
  const kit = useGripFit((s) => s.kit);
  const toggleKit = useGripFit((s) => s.toggleKit);
  const [sort, setSort] = useState<SortKey>("match");

  const results = useMemo(() => (diagnosis ? matchMice(diagnosis, 5) : []), [diagnosis]);
  const sorted = useMemo(() => {
    const list = results.map((r, i) => ({ r, rank: i + 1 }));
    if (sort === "value") list.sort((a, b) => b.r.score / b.r.mouse.price - a.r.score / a.r.mouse.price);
    if (sort === "light") list.sort((a, b) => a.r.mouse.weight - b.r.mouse.weight);
    return list;
  }, [results, sort]);

  if (!hydrated) return <PageLoading />;
  if (!diagnosis)
    return (
      <EmptyState
        title="아직 진단 결과가 없어요"
        desc="1분 핏 진단을 마치면 내 손에 맞는 마우스를 추천해 드려요."
        cta="핏 진단 시작하기"
        href="/diagnose"
      />
    );

  const ideal = idealSize(diagnosis);

  const onToggle = (id: string) => {
    const ok = toggleKit(id);
    if (!ok) toast(`목업은 최대 ${KIT_MAX}개까지 담을 수 있어요. 다른 모델을 빼고 담아주세요.`);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 pb-36 pt-6">
      {/* 요약 배너 */}
      <section className="card relative overflow-hidden p-4 sm:p-5">
        <div className="pointer-events-none absolute -right-10 -top-20 h-48 w-48 rounded-full bg-electric/10 blur-3xl" />
        <p className="text-xs text-muted">내 핏 프로필</p>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
          <p className="num text-[17px] font-bold tracking-tight sm:text-lg">{describeInput(diagnosis)}</p>
          <AppLink
            href="/diagnose"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-bg px-3.5 text-xs font-medium hover:border-electric/50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> 다시 진단하기
          </AppLink>
        </div>
        <p className="mt-2 flex flex-wrap items-center gap-x-1.5 text-xs text-muted">
          <Ruler className="h-3.5 w-3.5 text-electric" />
          권장 크기 <b className="num text-zinc-200">{ideal.length}×{ideal.width}mm</b>
          {diagnosis.noTape && <span className="text-coral">· 평균치 기준 (측정 시트로 재확인 권장)</span>}
        </p>
      </section>

      {/* 필터 탭 */}
      <div className="mt-6 flex items-center justify-between gap-3">
        <h1 className="text-lg font-bold">
          맞춤 추천 <span className="num text-volt">{results.length}</span>
        </h1>
        <div role="tablist" className="flex rounded-full border border-line bg-surface p-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={sort === t.id}
              onClick={() => setSort(t.id)}
              className={cx(
                "h-8 rounded-full px-3 text-xs font-semibold transition sm:px-4",
                sort === t.id ? "bg-volt text-black" : "text-zinc-400 hover:text-zinc-100",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map(({ r, rank }) => (
          <MouseCard
            key={r.mouse.id}
            result={r}
            rank={rank}
            inKit={kit.includes(r.mouse.id)}
            onToggle={() => onToggle(r.mouse.id)}
          />
        ))}
      </div>

      {/* 하단 고정 바 */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3">
          <div className="min-w-0 flex-1">
            <p className="num text-sm font-semibold">
              선택된 목업 <span className="text-volt">{kit.length}</span>/{KIT_MAX}
            </p>
            <p className="truncate text-[11px] text-muted">+ 무료 손 측정 시트 포함</p>
          </div>
          <button
            type="button"
            disabled={kit.length === 0}
            onClick={() => push("/checkout")}
            className="flex h-12 shrink-0 items-center gap-1.5 rounded-2xl bg-volt px-5 text-sm font-bold text-black transition enabled:hover:brightness-110 disabled:bg-line disabled:text-zinc-500"
          >
            무료 체험 세트 신청하기 <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
