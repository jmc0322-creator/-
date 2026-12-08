"use client";

import { useState } from "react";
import { CheckCircle2, Crown, ExternalLink, Home, Package, Search, Timer, Truck } from "lucide-react";
import { getMouse, type Mouse } from "@/data/mice";
import { useGripFit, type Rating } from "@/lib/store";
import { AppLink } from "@/lib/nav";
import { cx, fmtWon } from "@/lib/format";
import { MouseImage } from "@/components/MouseImage";
import { StarRating } from "@/components/StarRating";
import { EmptyState, PageLoading } from "@/components/States";

const STAGES = [
  { icon: CheckCircle2, label: "신청 완료" },
  { icon: Truck, label: "키트 발송" },
  { icon: Timer, label: "7일 체험" },
  { icon: Home, label: "문 앞 반납" },
];

const CRITERIA: { key: keyof Rating; label: string }[] = [
  { key: "fit", label: "그립 밀착감" },
  { key: "wrist", label: "손목 편안함" },
  { key: "aim", label: "플릭/트래킹 안정감" },
];

const avg = (r?: Rating) => (r ? (r.fit + r.wrist + r.aim) / 3 : 0);
const complete = (r?: Rating) => !!r && r.fit > 0 && r.wrist > 0 && r.aim > 0;

/** 신청 후 경과일로 배송 단계 계산 (0: 신청, 1일+: 발송, 3일+: 체험, 10일+: 반납) */
function stageIndex(createdAt: string) {
  const days = (Date.now() - new Date(createdAt).getTime()) / 86400000;
  return days >= 10 ? 3 : days >= 3 ? 2 : days >= 1 ? 1 : 0;
}

export function FeedbackView() {
  const hydrated = useGripFit((s) => s.hydrated);
  const orders = useGripFit((s) => s.orders);
  const ratings = useGripFit((s) => s.ratings);
  const rate = useGripFit((s) => s.rate);
  const [orderIdx, setOrderIdx] = useState(0);

  if (!hydrated) return <PageLoading />;
  const order = orders[orderIdx] ?? orders[0];
  if (!order)
    return (
      <EmptyState
        title="신청 내역이 없어요"
        desc="핏 진단 후 무료 체험 세트를 신청하면 여기서 배송 상태와 평가를 관리할 수 있어요."
        cta="핏 진단 시작하기"
        href="/diagnose"
      />
    );

  const mice = order.mouseIds.map(getMouse).filter((m): m is Mouse => !!m);
  const orderRatings = ratings[order.id] ?? {};
  const doneCount = mice.filter((m) => complete(orderRatings[m.id])).length;
  const allDone = mice.length > 0 && doneCount === mice.length;
  const winner = allDone
    ? [...mice].sort(
        (a, b) =>
          avg(orderRatings[b.id]) - avg(orderRatings[a.id]) ||
          orderRatings[b.id].fit - orderRatings[a.id].fit ||
          a.price - b.price,
      )[0]
    : null;
  const stage = stageIndex(order.createdAt);
  const created = new Date(order.createdAt);

  return (
    <div className="mx-auto max-w-xl px-4 pb-16 pt-6">
      {/* 신청 완료 카드 */}
      <section className="card relative overflow-hidden p-5">
        <div className="pointer-events-none absolute -right-12 -top-16 h-44 w-44 rounded-full bg-volt/12 blur-3xl" />
        <div className="flex items-center gap-2 text-volt">
          <CheckCircle2 className="h-5 w-5" />
          <span className="text-sm font-semibold">신청이 완료됐어요</span>
        </div>
        <h1 className="mt-2 text-xl font-bold tracking-tight">
          {order.shipping.name}님의 GripFit 체험 키트
        </h1>
        <p className="num mt-1 text-xs text-muted">
          신청번호 {order.id} · {created.getMonth() + 1}월 {created.getDate()}일 신청 · 목업 {mice.length}종 + 측정 시트
        </p>
        {orders.length > 1 && (
          <label className="mt-3 flex items-center gap-2 text-xs text-muted">
            신청 내역
            <select
              value={orderIdx}
              onChange={(e) => setOrderIdx(Number(e.target.value))}
              className="num h-9 rounded-lg border border-line bg-bg px-2 text-sm text-zinc-200"
            >
              {orders.map((o, i) => (
                <option key={o.id} value={i}>{o.id}</option>
              ))}
            </select>
          </label>
        )}

        {/* 배송 단계 */}
        <ol className="relative mt-6 grid grid-cols-4">
          <div className="absolute left-[12.5%] right-[12.5%] top-4 h-0.5 bg-line" aria-hidden="true" />
          <div
            className="absolute left-[12.5%] top-4 h-0.5 bg-volt transition-all"
            style={{ width: `${(stage / 3) * 75}%` }}
            aria-hidden="true"
          />
          {STAGES.map(({ icon: Icon, label }, i) => (
            <li key={label} className="relative flex flex-col items-center gap-1.5 text-center">
              <span
                className={cx(
                  "grid h-8 w-8 place-items-center rounded-full border-2",
                  i <= stage ? "border-volt bg-volt text-black" : "border-line bg-surface text-zinc-500",
                )}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span className={cx("text-[11.5px]", i === stage ? "font-semibold text-zinc-100" : "text-muted")}>{label}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* 최종 인생 마우스 */}
      {winner && (
        <section className="relative mt-5 overflow-hidden rounded-2xl border border-volt/60 bg-[linear-gradient(160deg,rgba(200,255,0,0.12),rgba(21,25,34,1)_55%)] p-5">
          <div className="flex items-center gap-2 text-volt">
            <Crown className="h-5 w-5" />
            <span className="text-sm font-bold">최종 인생 마우스 확정</span>
          </div>
          <div className="mt-4 flex gap-4">
            <MouseImage mouse={winner} compact />
            <div className="min-w-0">
              <p className="text-xs text-muted">{winner.brand}</p>
              <p className="text-xl font-extrabold tracking-tight">{winner.name}</p>
              <p className="num mt-1 text-sm text-zinc-300">
                평균 <b className="text-volt">{avg(orderRatings[winner.id]).toFixed(1)}</b> / 5.0 · {winner.weight}g · {fmtWon(winner.price)}
              </p>
            </div>
          </div>
          <p className="mt-3 text-[13px] text-zinc-300">
            직접 쥐어보고 고른 모델이라 구매 후 방출 걱정이 없어요. 구매 시 왕복 배송비는 환급돼요.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <a
              href={`https://search.danawa.com/dsearch.php?query=${encodeURIComponent(`${winner.brand} ${winner.name}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 items-center justify-center gap-1.5 rounded-xl bg-volt text-sm font-bold text-black hover:brightness-110"
            >
              <Search className="h-4 w-4" /> 최저가 검색
            </a>
            <a
              href={`https://search.shopping.naver.com/search/all?query=${encodeURIComponent(`${winner.brand} ${winner.name}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 items-center justify-center gap-1.5 rounded-xl border border-line bg-bg text-sm font-semibold hover:border-volt/50"
            >
              바로 구매하기 <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </section>
      )}

      {/* 1분 그립 평가 */}
      <section className="mt-6">
        <div className="mb-3 flex items-end justify-between">
          <div>
            <h2 className="text-lg font-bold">1분 그립 평가</h2>
            <p className="text-xs text-muted">목업을 받아 쥐어본 뒤 항목별로 별점을 남겨주세요.</p>
          </div>
          <span className="num text-sm font-semibold">
            <span className="text-volt">{doneCount}</span>/{mice.length}
          </span>
        </div>
        <div className="space-y-3">
          {mice.map((m) => {
            const r = orderRatings[m.id];
            const isWinner = winner?.id === m.id;
            return (
              <article key={m.id} className={cx("card p-4", isWinner && "border-volt/60")}>
                <div className="mb-3 flex items-center gap-3">
                  <MouseImage mouse={m} compact />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-muted">{m.brand}</p>
                    <p className="truncate font-semibold">{m.name}</p>
                    <p className="num text-xs text-muted">
                      {complete(r) ? (
                        <>
                          평균 <b className="text-zinc-100">{avg(r).toFixed(1)}</b>점
                        </>
                      ) : (
                        "평가 전"
                      )}
                    </p>
                  </div>
                  {isWinner && <Crown className="h-5 w-5 text-volt" />}
                </div>
                <div className="space-y-0.5 border-t border-line pt-2">
                  {CRITERIA.map((c) => (
                    <StarRating
                      key={c.key}
                      label={c.label}
                      value={r?.[c.key] ?? 0}
                      onChange={(v) => rate(order.id, m.id, c.key, v)}
                    />
                  ))}
                </div>
              </article>
            );
          })}
        </div>
        {!allDone && (
          <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
            <Package className="h-3.5 w-3.5 text-electric" />
            모든 목업을 평가하면 최고 점수 모델이 인생 마우스로 확정돼요.
          </p>
        )}
      </section>

      <div className="mt-8 text-center">
        <AppLink href="/diagnose" className="text-sm text-muted underline-offset-4 hover:text-zinc-200 hover:underline">
          다른 조건으로 다시 진단하기
        </AppLink>
      </div>
    </div>
  );
}
