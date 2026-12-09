import type { Grip } from "./mice";

export const GRIPS: { id: Grip; label: string; en: string; desc: string }[] = [
  { id: "palm", label: "팜 그립", en: "Palm", desc: "손바닥 전체를 마우스 등에 올려 안정적으로 쥐는 방식" },
  { id: "claw", label: "클로 그립", en: "Claw", desc: "손가락을 세우고 손바닥 뒤쪽만 닿게 쥐는 방식" },
  { id: "fingertip", label: "핑거팁 그립", en: "Fingertip", desc: "손가락 끝으로만 잡아 손바닥이 뜨는 방식" },
];

export type DiscomfortId =
  | "wrist"
  | "ringPinky"
  | "tooBig"
  | "tooSmall"
  | "humpPressure"
  | "tooHeavy"
  | "tooLight"
  | "slippery"
  | "heavyClick";

export const DISCOMFORTS: { id: DiscomfortId; label: string }[] = [
  { id: "wrist", label: "손목 피로·통증" },
  { id: "ringPinky", label: "약지·새끼손가락 불편/쓸림" },
  { id: "tooBig", label: "마우스가 너무 큼" },
  { id: "tooSmall", label: "마우스가 너무 작음" },
  { id: "humpPressure", label: "손바닥 등(Hump) 압박" },
  { id: "tooHeavy", label: "무거워서 에임이 둔함" },
  { id: "tooLight", label: "너무 가벼워 에임 흔들림" },
  { id: "slippery", label: "땀/코팅 미끄러짐" },
  { id: "heavyClick", label: "클릭압이 무거움" },
];

export type GameId = "valorant" | "cs2" | "ow2" | "pubg" | "apex" | "lol" | "er" | "sudden";

/** aim: -1 = 플릭 위주, 0 = 균형, 1 = 트래킹 위주 */
export const GAMES: { id: GameId; label: string; aim: -1 | 0 | 1 }[] = [
  { id: "valorant", label: "발로란트", aim: -1 },
  { id: "cs2", label: "CS2", aim: -1 },
  { id: "ow2", label: "오버워치 2", aim: 1 },
  { id: "pubg", label: "배틀그라운드", aim: 0 },
  { id: "apex", label: "에이펙스 레전드", aim: 1 },
  { id: "lol", label: "리그 오브 레전드", aim: 0 },
  { id: "er", label: "이터널 리턴", aim: 0 },
  { id: "sudden", label: "서든어택", aim: -1 },
];

export type BudgetId = "value" | "balance" | "flagship";

export const BUDGETS: { id: BudgetId; label: string; sub: string; min: number; max: number }[] = [
  { id: "value", label: "5~10만 원", sub: "가성비", min: 50000, max: 100000 },
  { id: "balance", label: "10~15만 원", sub: "밸런스", min: 100000, max: 150000 },
  { id: "flagship", label: "15만 원 이상", sub: "플래그십", min: 150000, max: Infinity },
];

export const AIM_LABELS: Record<number, string> = {
  1: "플릭 중시",
  2: "플릭 성향",
  3: "밸런스",
  4: "트래킹 성향",
  5: "트래킹 중시",
};

export const DEFAULT_HAND = { length: 18.5, width: 9.0 };
