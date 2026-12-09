"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Info } from "lucide-react";
import type { Grip } from "@/data/mice";
import {
  AIM_LABELS,
  BUDGETS,
  DEFAULT_HAND,
  DISCOMFORTS,
  GAMES,
  GRIPS,
  type BudgetId,
  type DiscomfortId,
  type GameId,
} from "@/data/options";
import { idealSize, type DiagnosisInput } from "@/lib/matcher";
import { useGripFit } from "@/lib/store";
import { useNav } from "@/lib/nav";
import { cx } from "@/lib/format";
import { GripIllustration } from "@/components/GripIllustration";
import { HandMeasureGuide } from "@/components/HandMeasureGuide";

const TOTAL = 4;
const TITLES = ["그립 스타일", "손 크기 측정", "현재 마우스 불편한 점", "게임 · 에임 성향 · 예산"];

const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

function Range({
  id,
  label,
  value,
  min,
  max,
  step,
  onChange,
  color,
  unit = "cm",
  disabled,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  color: string;
  unit?: string;
  disabled?: boolean;
}) {
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <div className={cx(disabled && "opacity-45")}>
      <div className="mb-1 flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm text-zinc-300">
          {label}
        </label>
        <span className="num text-xl font-bold" style={{ color }}>
          {value.toFixed(1)}
          <span className="ml-0.5 text-sm font-medium text-muted">{unit}</span>
        </span>
      </div>
      <input
        id={id}
        type="range"
        className="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ ["--fill" as string]: `${fill}%`, ["--track-color" as string]: color }}
      />
      <div className="num flex justify-between text-[11px] text-muted">
        <span>{min.toFixed(1)}</span>
        <span>{max.toFixed(1)}</span>
      </div>
    </div>
  );
}

export function DiagnoseView() {
  const { push } = useNav();
  const saved = useGripFit((s) => s.diagnosis);
  const hydrated = useGripFit((s) => s.hydrated);
  const setDiagnosis = useGripFit((s) => s.setDiagnosis);

  const [step, setStep] = useState(1);
  const [grip, setGrip] = useState<Grip | null>(null);
  const [handLength, setHandLength] = useState(DEFAULT_HAND.length);
  const [handWidth, setHandWidth] = useState(DEFAULT_HAND.width);
  const [noTape, setNoTape] = useState(false);
  const [discomforts, setDiscomforts] = useState<DiscomfortId[]>([]);
  const [games, setGames] = useState<GameId[]>([]);
  const [aim, setAim] = useState(3);
  const [budget, setBudget] = useState<BudgetId | null>(null);

  // 이전 진단값이 있으면 불러와서 수정할 수 있게
  useEffect(() => {
    if (!hydrated || !saved) return;
    setGrip(saved.grip);
    setHandLength(saved.handLength);
    setHandWidth(saved.handWidth);
    setNoTape(saved.noTape);
    setDiscomforts(saved.discomforts);
    setGames(saved.games);
    setAim(saved.aim);
    setBudget(saved.budget);
  }, [hydrated, saved]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [step]);

  const canNext =
    step === 1 ? !!grip : step === 4 ? games.length > 0 && !!budget : true;

  const hint =
    step === 1 ? "그립 스타일을 선택해 주세요" : step === 4 ? (games.length ? "예산 범위를 선택해 주세요" : "주력 게임을 1개 이상 선택해 주세요") : "";

  const submit = () => {
    if (!grip || !budget) return;
    const input: DiagnosisInput = {
      grip,
      handLength: noTape ? DEFAULT_HAND.length : handLength,
      handWidth: noTape ? DEFAULT_HAND.width : handWidth,
      noTape,
      discomforts,
      games,
      aim,
      budget,
    };
    setDiagnosis(input);
    push("/result");
  };

  const ideal = grip ? idealSize({ grip, handLength, handWidth }) : null;

  return (
    <div className="mx-auto max-w-xl px-4 pb-32 pt-6">
      {/* 프로그레스 */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="font-medium text-zinc-300">{TITLES[step - 1]}</span>
          <span className="num text-muted">
            <span className="font-semibold text-volt">{step}</span> / {TOTAL}
          </span>
        </div>
        <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
          {Array.from({ length: TOTAL }, (_, i) => (
            <div key={i} className={cx("h-1.5 rounded-full transition-colors", i < step ? "bg-volt" : "bg-line")} />
          ))}
        </div>
      </div>

      {step === 1 && (
        <section>
          <h1 className="text-2xl font-bold tracking-tight">마우스를 어떻게 쥐나요?</h1>
          <p className="mt-1.5 text-sm text-muted">평소 게임할 때 손 모양에 가장 가까운 것을 골라주세요.</p>
          <div className="mt-6 grid gap-3">
            {GRIPS.map((g) => {
              const active = grip === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGrip(g.id)}
                  aria-pressed={active}
                  className={cx(
                    "card flex items-center gap-4 p-4 text-left transition",
                    active ? "border-volt bg-volt/[0.04]" : "hover:border-[#323a4d]",
                  )}
                >
                  <div className="w-28 shrink-0 rounded-xl border border-line bg-bg p-2">
                    <GripIllustration grip={g.id} active={active} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">
                      {g.label} <span className="text-xs font-normal text-muted">{g.en}</span>
                    </p>
                    <p className="mt-1 text-[13px] leading-snug text-zinc-400">{g.desc}</p>
                  </div>
                  <span
                    className={cx(
                      "grid h-6 w-6 shrink-0 place-items-center rounded-full border",
                      active ? "border-volt bg-volt text-black" : "border-line",
                    )}
                  >
                    {active && <Check className="h-3.5 w-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {step === 2 && (
        <section>
          <h1 className="text-2xl font-bold tracking-tight">손 크기를 재볼까요?</h1>
          <p className="mt-1.5 text-sm text-muted">손바닥을 펴고 줄자나 자로 아래 두 구간을 재주세요.</p>
          <div className="card mt-5 flex flex-col items-center gap-3 p-4 sm:flex-row sm:items-start">
            <HandMeasureGuide length={noTape ? DEFAULT_HAND.length : handLength} width={noTape ? DEFAULT_HAND.width : handWidth} />
            <ul className="space-y-3 text-[13px] leading-snug text-zinc-300 sm:pt-6">
              <li className="flex gap-2">
                <span className="mt-1.5 h-0.5 w-4 shrink-0 border-t-2 border-dashed border-electric" />
                <span>
                  <b className="text-electric">손 길이</b> · 손목 첫 주름부터 중지 끝까지
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-0.5 w-4 shrink-0 border-t-2 border-dashed border-volt" />
                <span>
                  <b className="text-volt">손 너비</b> · 엄지를 포함해 가장 넓은 폭
                </span>
              </li>
            </ul>
          </div>

          <div className="card mt-4 space-y-5 p-4">
            <Range id="hl" label="손 길이" value={handLength} min={15} max={21.5} step={0.1} onChange={setHandLength} color="#00E5FF" disabled={noTape} />
            <Range id="hw" label="손 너비" value={handWidth} min={7} max={11.5} step={0.1} onChange={setHandWidth} color="#C8FF00" disabled={noTape} />
          </div>

          <label className="card mt-3 flex cursor-pointer items-start gap-3 p-4">
            <input
              type="checkbox"
              checked={noTape}
              onChange={(e) => setNoTape(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-[#C8FF00]"
            />
            <span className="text-sm">
              줄자가 없어요
              <span className="mt-0.5 block text-xs text-muted">
                평균치(18.5×9.0cm)로 먼저 보고, 키트에 동봉된 무료 측정 시트로 다시 재볼게요
              </span>
            </span>
          </label>

          {ideal && !noTape && (
            <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
              <Info className="h-3.5 w-3.5 text-electric" />
              이 손 크기의 권장 마우스: 길이 <b className="num text-zinc-200">{ideal.length}mm</b> · 너비{" "}
              <b className="num text-zinc-200">{ideal.width}mm</b> 전후
            </p>
          )}
        </section>
      )}

      {step === 3 && (
        <section>
          <h1 className="text-2xl font-bold tracking-tight">지금 마우스, 뭐가 불편한가요?</h1>
          <p className="mt-1.5 text-sm text-muted">해당하는 것을 모두 골라주세요. 없으면 그냥 넘어가도 돼요.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {DISCOMFORTS.map((d) => {
              const on = discomforts.includes(d.id);
              return (
                <button
                  key={d.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setDiscomforts((a) => toggle(a, d.id))}
                  className={cx(
                    "h-11 rounded-full border px-4 text-sm transition",
                    on ? "border-coral bg-coral/12 font-semibold text-coral" : "border-line bg-surface text-zinc-300 hover:border-[#323a4d]",
                  )}
                >
                  {d.label}
                </button>
              );
            })}
          </div>
          <p className="num mt-4 text-xs text-muted">{discomforts.length}개 선택됨</p>
        </section>
      )}

      {step === 4 && (
        <section className="space-y-7">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">마지막으로, 플레이 스타일</h1>
            <p className="mt-1.5 text-sm text-muted">주력 게임과 에임 성향, 예산을 알려주세요.</p>
          </div>

          <div>
            <h2 className="mb-2.5 text-sm font-semibold">주력 게임 <span className="font-normal text-muted">(다중 선택)</span></h2>
            <div className="grid grid-cols-2 gap-2">
              {GAMES.map((g) => {
                const on = games.includes(g.id);
                return (
                  <button
                    key={g.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setGames((a) => toggle(a, g.id))}
                    className={cx(
                      "flex h-12 items-center justify-between rounded-xl border px-3.5 text-sm transition",
                      on ? "border-volt bg-volt/[0.06] font-semibold text-zinc-50" : "border-line bg-surface text-zinc-300 hover:border-[#323a4d]",
                    )}
                  >
                    {g.label}
                    {on && <Check className="h-4 w-4 text-volt" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="card p-4">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-sm font-semibold">에임 성향</h2>
              <span className="rounded-full bg-electric/10 px-2.5 py-0.5 text-xs font-semibold text-electric">{AIM_LABELS[aim]}</span>
            </div>
            <input
              type="range"
              className="range"
              min={1}
              max={5}
              step={1}
              value={aim}
              aria-label="에임 성향"
              aria-valuetext={AIM_LABELS[aim]}
              onChange={(e) => setAim(Number(e.target.value))}
              style={{ ["--fill" as string]: `${((aim - 1) / 4) * 100}%`, ["--track-color" as string]: "#00E5FF" }}
            />
            <div className="mt-1 grid grid-cols-5 text-center text-[10px] text-muted">
              {[1, 2, 3, 4, 5].map((n) => (
                <span key={n} className={cx("num", aim === n && "text-electric")}>{n}</span>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-[11.5px] leading-snug">
              <p><b className="block text-zinc-200">플릭(Flick) 중시</b><span className="text-muted">순간 반응/정지력</span></p>
              <p className="text-center"><b className="block text-zinc-200">밸런스</b></p>
              <p className="text-right"><b className="block text-zinc-200">트래킹(Tracking) 중시</b><span className="text-muted">지속 추적/글라이딩</span></p>
            </div>
          </div>

          <div>
            <h2 className="mb-2.5 text-sm font-semibold">예산 범위</h2>
            <div className="grid gap-2 sm:grid-cols-3">
              {BUDGETS.map((b) => {
                const on = budget === b.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setBudget(b.id)}
                    className={cx(
                      "rounded-xl border p-3.5 text-left transition",
                      on ? "border-volt bg-volt/[0.06]" : "border-line bg-surface hover:border-[#323a4d]",
                    )}
                  >
                    <p className="num font-semibold">{b.label}</p>
                    <p className={cx("text-xs", on ? "text-volt" : "text-muted")}>{b.sub}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 하단 이전/다음 */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-bg/90 backdrop-blur-md">
        <div className="mx-auto max-w-xl px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3">
          {!canNext && hint && <p className="mb-2 text-center text-xs text-muted">{hint}</p>}
          <div className="flex gap-2">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="flex h-13 w-24 items-center justify-center gap-1 rounded-2xl border border-line bg-surface text-sm font-medium"
              >
                <ArrowLeft className="h-4 w-4" /> 이전
              </button>
            )}
            <button
              type="button"
              disabled={!canNext}
              onClick={() => (step < TOTAL ? setStep((s) => s + 1) : submit())}
              className="flex h-13 flex-1 items-center justify-center gap-1.5 rounded-2xl bg-volt text-[15px] font-bold text-black transition enabled:hover:brightness-110 disabled:bg-line disabled:text-zinc-500"
            >
              {step < TOTAL ? "다음" : "내 맞춤 마우스 결과 보기"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
