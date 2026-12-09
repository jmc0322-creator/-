"use client";

import { ArrowRight, Box, Clock, Ruler, Undo2 } from "lucide-react";
import { AppLink } from "@/lib/nav";
import { MICE } from "@/data/mice";
import { MouseSilhouette } from "@/components/MouseSilhouette";

const KIT_ITEMS = [
  {
    icon: Ruler,
    color: "text-electric",
    title: "정밀 손 크기 측정 시트",
    desc: "손 길이·너비·그립 각도까지 1mm 단위로 재는 전용 시트",
  },
  {
    icon: Box,
    color: "text-volt",
    title: "추천 마우스 실물 쉘 3종",
    desc: "실제 치수 그대로 3D 프린팅한 목업으로 쥐어보고 비교",
  },
  {
    icon: Undo2,
    color: "text-zinc-300",
    title: "문 앞 반납 파우치",
    desc: "7일 체험 후 동봉된 파우치에 넣어 문 앞에 두면 끝",
  },
];

const STEPS = [
  ["1분 핏 진단", "그립·손 크기·불편한 점·에임 성향 입력"],
  ["맞춤 추천", "10종 이스포츠 마우스 매칭률 계산"],
  ["목업 3종 체험", "실물 크기 쉘을 7일간 직접 쥐어보기"],
  ["인생 마우스 확정", "체험 평가로 최종 모델 선택 후 구매"],
];

export function LandingView() {
  const preview = [MICE[1], MICE[0], MICE[4]];
  return (
    <div className="mx-auto max-w-5xl px-4 pb-20">
      {/* Hero */}
      <section className="grid items-center gap-10 pt-10 md:grid-cols-[1.1fr_1fr] md:pt-16">
        <div>
          <p className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-electric/30 bg-electric/5 px-3 py-1 text-xs font-medium text-electric">
            <Clock className="h-3.5 w-3.5" /> 7일 무료 목업 체험
          </p>
          <h1 className="text-[32px] font-extrabold leading-[1.18] tracking-tight [text-wrap:balance] md:text-[44px]">
            리뷰만 보고 샀다 또 당근행?
            <br />
            <span className="text-volt">내 손에 맞는 마우스,</span>
            <br />
            무료 목업으로 먼저 쥐어보세요.
          </h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-zinc-400">
            손 크기와 그립, 에임 성향으로 이스포츠 마우스 10종의 매칭률을 계산하고, 상위 모델의 실물 크기
            쉘을 집으로 보내드려요. 사기 전에 쥐어보면 중고 방출은 끝.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <AppLink
              href="/diagnose"
              className="group inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-volt px-7 text-[16px] font-bold text-black shadow-[0_8px_32px_-8px_rgba(200,255,0,0.55)] transition hover:brightness-110"
            >
              1분 내 손 핏 진단 시작하기
              <ArrowRight className="h-5 w-5 transition group-hover:translate-x-0.5" />
            </AppLink>
            <span className="text-xs text-muted">회원가입 없이 바로 · 대여료 0원</span>
          </div>
        </div>

        {/* 키트 시각화 */}
        <div className="card relative overflow-hidden p-5">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-volt/10 blur-3xl" />
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-semibold">SHELLAB 무료 체험 키트</p>
            <span className="num rounded-full bg-volt/15 px-2 py-0.5 text-xs font-semibold text-volt">0원</span>
          </div>
          <div className="relative mb-4 grid grid-cols-3 gap-2 rounded-xl border border-line bg-bg/70 p-3">
            {preview.map((m) => (
              <div key={m.id} className="flex flex-col items-center gap-1">
                <MouseSilhouette mouse={m} className="h-24" />
                <span className="num text-[10.5px] text-muted">
                  {m.dimensions.length}×{m.dimensions.width}
                </span>
              </div>
            ))}
            <span className="absolute -top-2.5 left-3 rounded bg-surface px-1.5 text-[10.5px] text-zinc-400">
              실물 크기 쉘 목업 × 3
            </span>
          </div>
          <ul className="space-y-2.5">
            {KIT_ITEMS.map(({ icon: Icon, color, title, desc }) => (
              <li key={title} className="flex gap-3 rounded-xl bg-surface-2 p-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-bg">
                  <Icon className={`h-[18px] w-[18px] ${color}`} />
                </span>
                <div>
                  <p className="text-sm font-semibold">{title}</p>
                  <p className="text-xs leading-relaxed text-muted">{desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 진행 방식 */}
      <section className="mt-16">
        <h2 className="mb-5 text-lg font-bold">이렇게 진행돼요</h2>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="card p-4">
              <span className="num text-xs font-semibold text-electric">STEP {i + 1}</span>
              <p className="mt-1 font-semibold">{t}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 지원 모델 */}
      <section className="mt-12">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-lg font-bold">진단 대상 마우스 10종</h2>
          <span className="text-xs text-muted">실측 스펙 기반</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {MICE.map((m) => (
            <span key={m.id} className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-zinc-300">
              {m.brand} <span className="text-zinc-100">{m.name}</span>
              <span className="num ml-1.5 text-muted">{m.weight}g</span>
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
