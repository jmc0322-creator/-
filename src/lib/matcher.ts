import { MICE, type Grip, type Mouse } from "@/data/mice";
import {
  BUDGETS,
  GAMES,
  GRIPS,
  type BudgetId,
  type DiscomfortId,
  type GameId,
} from "@/data/options";

export interface DiagnosisInput {
  grip: Grip;
  /** cm */
  handLength: number;
  /** cm */
  handWidth: number;
  /** 줄자 없음 → 평균치로 계산 */
  noTape: boolean;
  discomforts: DiscomfortId[];
  games: GameId[];
  /** 1 = 플릭 중시 … 5 = 트래킹 중시 */
  aim: number;
  budget: BudgetId;
}

export interface MatchFactor {
  key: string;
  points: number;
  /** 추천 사유 문장 조각 (긍정 요인만 사용) */
  reason?: string;
}

export interface MatchResult {
  mouse: Mouse;
  /** 0 ~ 99 */
  score: number;
  reason: string;
  badges: string[];
  overBudget: boolean;
  factors: MatchFactor[];
}

/**
 * 그립별 이상적인 마우스 크기 모델.
 * 손 길이 18.5cm / 너비 9.0cm 기준점(anchor)에서 손 크기 1cm당 길이 4.5mm, 너비 2.5mm씩 선형 보정.
 * (커뮤니티 핏 가이드·실측 사례 기반 근사치)
 */
const GRIP_MODEL: Record<Grip, { length: number; width: number }> = {
  palm: { length: 125, width: 63.5 },
  claw: { length: 120, width: 62 },
  fingertip: { length: 115, width: 60.5 },
};

export function idealSize(input: Pick<DiagnosisInput, "grip" | "handLength" | "handWidth">) {
  const a = GRIP_MODEL[input.grip];
  return {
    length: Math.round((a.length + (input.handLength - 18.5) * 4.5) * 10) / 10,
    width: Math.round((a.width + (input.handWidth - 9) * 2.5) * 10) / 10,
  };
}

const AFFINITY_VALUE = { flick: -1, balanced: 0, tracking: 1 } as const;

const won = (n: number) => `${Math.round(n / 10000)}만 원`;

function scoreMouse(m: Mouse, input: DiagnosisInput) {
  const f: MatchFactor[] = [];
  const has = (d: DiscomfortId) => input.discomforts.includes(d);
  const ideal = idealSize(input);
  const { length, width, height } = m.dimensions;
  const gripLabel = GRIPS.find((g) => g.id === input.grip)!.label;

  // 1) 길이 적합도 (최대 30)
  const lenDiff = Math.abs(length - ideal.length);
  const lenPts = 30 - Math.max(0, lenDiff - 2) * 1.7;
  f.push({
    key: "length",
    points: Math.max(-6, lenPts),
    reason:
      lenDiff <= 4
        ? `${input.handLength.toFixed(1)}cm 손 ${gripLabel}에 딱 맞는 ${length}mm 길이`
        : undefined,
  });

  // 2) 너비 적합도 (최대 15)
  const widDiff = Math.abs(width - ideal.width);
  f.push({
    key: "width",
    points: Math.max(-4, 15 - Math.max(0, widDiff - 1.5) * 1.6),
    reason: widDiff <= 2 ? `손 너비 ${input.handWidth.toFixed(1)}cm에 맞는 ${width}mm 폭` : undefined,
  });

  // 3) 그립 궁합 (최대 15)
  const gripOk = m.recommendedGrips.includes(input.grip);
  const primary = m.recommendedGrips[0] === input.grip;
  f.push({
    key: "grip",
    points: gripOk ? (primary ? 15 : 12) : 3,
    reason: primary && m.tags.includes("클로 특화") ? "클로 그립 특화 쉘" : undefined,
  });

  // 4) 에임 성향 (슬라이더 + 주력 게임 경향)
  const sliderAim = (input.aim - 3) / 2; // -1 ~ 1
  const gameAims = GAMES.filter((g) => input.games.includes(g.id)).map((g) => g.aim);
  const gameAim = gameAims.length ? gameAims.reduce<number>((a, b) => a + b, 0) / gameAims.length : 0;
  const userAim = sliderAim * 0.75 + gameAim * 0.25;
  const aimGap = Math.abs(userAim - AFFINITY_VALUE[m.aimAffinity]);
  f.push({
    key: "aim",
    points: 12 - aimGap * 7,
    reason:
      aimGap < 0.5
        ? m.aimAffinity === "flick"
          ? "플릭 후 정지력이 좋은 세팅"
          : m.aimAffinity === "tracking"
            ? "트래킹 시 안정적인 글라이딩"
            : "플릭·트래킹 모두 무난한 밸런스"
        : undefined,
  });

  if (userAim <= -0.4 && m.hump === "back") {
    f.push({ key: "flickHump", points: 5, reason: "후방 등이 플릭 제어력을 받쳐줌" });
  }
  if (userAim <= -0.4 && m.weight <= 52) {
    f.push({ key: "flickWeight", points: 3, reason: `${m.weight}g 경량으로 순간 반응 유리` });
  }
  if (userAim >= 0.4 && (m.shape === "ergo" || m.weight >= 55)) {
    f.push({ key: "trackMass", points: 4, reason: "적당한 무게감으로 추적 에임이 차분함" });
  }
  if (input.grip === "palm" && m.shape === "ergo") {
    f.push({ key: "palmErgo", points: 4, reason: "손바닥을 감싸는 인체공학 쉘" });
  }

  // 5) 불편 사항 반영
  if (has("wrist")) {
    if (m.shape === "ergo") f.push({ key: "wristErgo", points: 7, reason: "비대칭 쉘로 손목 비틀림 감소" });
    if (m.weight <= 52) f.push({ key: "wristLight", points: 4, reason: "가벼워 손목 피로가 덜함" });
    if (m.weight >= 60) f.push({ key: "wristHeavy", points: -3 });
  }
  if (has("ringPinky")) {
    if (width >= 64 || m.tags.includes("넓은 약지 공간"))
      f.push({ key: "pinkyWide", points: 5, reason: "넓은 후면으로 약지·새끼 쓸림 완화" });
    else if (width <= 61) f.push({ key: "pinkyNarrow", points: -4 });
  }
  if (has("tooBig")) {
    f.push(
      length <= ideal.length
        ? { key: "smaller", points: 5, reason: "지금 마우스보다 콤팩트한 크기" }
        : { key: "stillBig", points: -5 },
    );
  }
  if (has("tooSmall")) {
    f.push(
      length >= ideal.length
        ? { key: "bigger", points: 5, reason: "손을 넉넉히 받쳐주는 크기" }
        : { key: "stillSmall", points: -5 },
    );
  }
  if (has("humpPressure")) {
    if (m.hump === "back" && input.grip === "palm") f.push({ key: "humpBack", points: -5 });
    else if (height <= 38) f.push({ key: "humpLow", points: 5, reason: `${height}mm 낮은 등으로 손바닥 압박 해소` });
    else if (m.hump === "center") f.push({ key: "humpCenter", points: 2 });
  }
  if (has("tooHeavy")) {
    if (m.weight <= 52) f.push({ key: "light", points: 6, reason: `${m.weight}g 초경량으로 에임이 가벼워짐` });
    else if (m.weight >= 60) f.push({ key: "heavy", points: -4 });
  }
  if (has("tooLight")) {
    if (m.weight >= 55) f.push({ key: "stable", points: 5, reason: `${m.weight}g 적당한 무게로 에임 흔들림 억제` });
    else if (m.weight <= 50) f.push({ key: "tooLightAgain", points: -5 });
  }
  if (has("slippery") && m.tags.includes("논슬립 코팅")) {
    f.push({ key: "coating", points: 5, reason: "논슬립 코팅으로 땀에도 덜 미끄러짐" });
  }
  if (has("heavyClick") && m.tags.includes("가벼운 클릭")) {
    f.push({ key: "click", points: 4, reason: "가벼운 클릭압으로 연타가 편함" });
  }

  // 6) 예산
  const budget = BUDGETS.find((b) => b.id === input.budget)!;
  const overBy = m.price - budget.max;
  const overBudget = overBy > 0;
  if (overBudget) {
    f.push({ key: "overBudget", points: -Math.min(18, 4 + (overBy / 10000) * 2.2) });
  } else if (m.price < budget.min) {
    f.push({ key: "underBudget", points: 2, reason: `예산보다 저렴한 ${won(m.price)}대` });
  } else {
    f.push({ key: "inBudget", points: 3 });
  }

  const raw = f.reduce((a, b) => a + b.points, 0);
  return { factors: f, raw, overBudget, overBy };
}

/** raw 점수(이론상 약 -20 ~ 105)를 0~99% 매칭률로 변환 */
function toPercent(raw: number) {
  const pct = 22 + raw * 0.82;
  return Math.max(0, Math.min(99, Math.round(pct)));
}

const SIZE_KEYS = new Set(["length", "width"]);

function buildReason(r: { factors: MatchFactor[]; overBudget: boolean; overBy: number }) {
  const positive = r.factors
    .filter((x) => x.reason && x.points > 0)
    .sort((a, b) => b.points - a.points);
  // 크기 사유 1개 + 성향/불편 해소 사유 1개를 섞어 입력값과 연결된 문장을 만든다
  const size = positive.find((x) => SIZE_KEYS.has(x.key));
  // 일반적인 성향 일치·예산 문구보다 구체적인 특징(등 위치, 무게, 불편 해소)을 먼저 보여준다
  const generic = (k: string) => (k === "aim" || k === "underBudget" ? 1 : 0);
  const extras = positive
    .filter((x) => !SIZE_KEYS.has(x.key))
    .sort((a, b) => generic(a.key) - generic(b.key));
  const parts = [extras[0], size ?? extras[1]].filter(Boolean).map((x) => x!.reason!);
  let text = parts.length
    ? parts.join(" · ")
    : r.overBudget
      ? "전체 스펙이 무난하게 맞는 대안 모델"
      : "예산 안에서 고를 수 있는 가장 근접한 핏";
  if (r.overBudget) text += ` (예산 ${won(r.overBy)} 초과)`;
  return text;
}

export function matchMice(input: DiagnosisInput, limit = 5): MatchResult[] {
  const scored = MICE.map((mouse) => {
    const s = scoreMouse(mouse, input);
    return {
      mouse,
      score: toPercent(s.raw),
      reason: buildReason(s),
      badges: [] as string[],
      overBudget: s.overBudget,
      factors: s.factors,
    };
  }).sort((a, b) => b.score - a.score || a.mouse.price - b.mouse.price);

  const top = scored.slice(0, limit);

  // 예산 초과 모델이 상위에 있으면 예산 내 모델에 "가성비 대안" 태그
  const anyOver = top.some((r) => r.overBudget);
  const bestValue = [...top].sort(
    (a, b) => b.score / b.mouse.price - a.score / a.mouse.price,
  )[0];
  for (const r of top) {
    if (r.overBudget) r.badges.push("예산 초과");
    else if (anyOver) r.badges.push("가성비 대안");
    if (r === bestValue && !r.badges.includes("가성비 대안")) r.badges.push("가성비 최고");
  }
  if (top[0]) top[0].badges.unshift("베스트 핏");
  return top;
}

export function describeInput(input: DiagnosisInput) {
  const grip = GRIPS.find((g) => g.id === input.grip)?.label ?? "";
  const aim = ["", "플릭 중시", "플릭 성향", "밸런스", "트래킹 성향", "트래킹 중시"][input.aim];
  const games = GAMES.filter((g) => input.games.includes(g.id))
    .map((g) => g.label)
    .slice(0, 2)
    .join("/");
  return [
    `${input.handLength.toFixed(1)}×${input.handWidth.toFixed(1)}cm`,
    grip,
    aim,
    games || null,
  ]
    .filter(Boolean)
    .join(" · ");
}
