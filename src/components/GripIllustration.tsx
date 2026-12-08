import type { Grip } from "@/data/mice";

/** 측면 실루엣으로 그립별 손-마우스 접촉 지점을 표현 (Lime 점 = 접촉 지점) */
export function GripIllustration({ grip, active }: { grip: Grip; active?: boolean }) {
  const stroke = active ? "#C8FF00" : "#5b6478";
  const mouse = "M14 70 C14 52 30 40 54 40 C78 40 96 48 104 62 C108 68 106 74 100 74 H20 C16 74 14 72 14 70 Z";
  const hands: Record<Grip, { hand: string; dots: [number, number][] }> = {
    palm: {
      hand: "M6 52 C10 34 34 26 60 28 C80 30 98 40 108 54 L112 62 C104 52 86 42 62 40 C40 38 22 44 16 58 Z",
      dots: [[24, 50], [56, 38], [96, 52]],
    },
    claw: {
      hand: "M10 40 C16 24 38 18 56 22 C66 24 70 18 80 14 C92 10 104 22 104 40 L108 58 C100 46 96 34 86 28 C78 26 72 34 60 36 C42 38 26 40 18 52 Z",
      dots: [[22, 50], [104, 58]],
    },
    fingertip: {
      hand: "M30 22 C40 12 60 10 76 14 C90 18 104 28 108 44 L110 60 C102 48 98 38 86 32 C72 26 56 26 44 30 Z",
      dots: [[106, 58], [60, 64]],
    },
  };
  const h = hands[grip];
  return (
    <svg viewBox="0 0 120 84" className="h-16 w-full" aria-hidden="true">
      <line x1="4" y1="76" x2="116" y2="76" stroke="#242A38" strokeWidth="1.5" />
      <path d={mouse} fill="#1b202b" stroke="#3a4256" strokeWidth="1.5" />
      <path d={h.hand} fill={active ? "rgba(200,255,0,0.08)" : "rgba(255,255,255,0.03)"} stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
      {h.dots.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill={active ? "#C8FF00" : "#00E5FF"} />
      ))}
    </svg>
  );
}
