import type { Mouse } from "@/data/mice";

/** 스펙 비율(길이:너비)을 반영한 탑다운 마우스 실루엣 */
export function MouseSilhouette({ mouse, className }: { mouse: Mouse; className?: string }) {
  const { length, width } = mouse.dimensions;
  const L = 120; // 길이를 120 유닛으로 정규화
  const hw = ((width / length) * L) / 2;
  const cx = 50;
  const T = 14;
  const B = T + L;
  const ergo = mouse.shape === "ergo";
  // 좌(엄지)·우측 반폭 프로파일: [앞, 허리, 최대폭, 뒤]
  const left = ergo ? [0.8, 0.78, 1.02, 0.92] : [0.82, 0.86, 1, 0.93];
  const right = ergo ? [0.78, 0.92, 0.96, 0.86] : left;
  const side = (p: number[], dir: 1 | -1) => {
    const x = (k: number) => (cx + dir * hw * k).toFixed(1);
    return [
      `C ${x(p[0] * 0.7)} ${T} ${x(p[0])} ${T + L * 0.08} ${x(p[0])} ${T + L * 0.22}`,
      `C ${x(p[0])} ${T + L * 0.36} ${x(p[1])} ${T + L * 0.44} ${x(p[1])} ${T + L * 0.52}`,
      `C ${x(p[1])} ${T + L * 0.62} ${x(p[2])} ${T + L * 0.66} ${x(p[2])} ${T + L * 0.76}`,
      `C ${x(p[2])} ${T + L * 0.9} ${x(p[3] * 0.62)} ${B} ${cx} ${B}`,
    ];
  };
  const r = side(right, 1);
  // 왼쪽은 아래에서 위로 되돌아가도록 역순 구성
  const lx = (k: number) => (cx - hw * k).toFixed(1);
  const l = left;
  const d = [
    `M ${cx} ${T}`,
    ...r,
    `C ${lx(l[3] * 0.62)} ${B} ${lx(l[2])} ${T + L * 0.9} ${lx(l[2])} ${T + L * 0.76}`,
    `C ${lx(l[2])} ${T + L * 0.66} ${lx(l[1])} ${T + L * 0.62} ${lx(l[1])} ${T + L * 0.52}`,
    `C ${lx(l[1])} ${T + L * 0.44} ${lx(l[0])} ${T + L * 0.36} ${lx(l[0])} ${T + L * 0.22}`,
    `C ${lx(l[0])} ${T + L * 0.08} ${lx(l[0] * 0.7)} ${T} ${cx} ${T}`,
    "Z",
  ].join(" ");
  const humpY = T + L * (mouse.hump === "back" ? 0.7 : mouse.hump === "front" ? 0.42 : 0.56);
  const split = T + L * 0.38;
  const gid = `g-${mouse.id}`;

  return (
    <svg viewBox="0 0 100 148" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={gid} cx="50%" cy={`${((humpY - 0) / 148) * 100}%`} r="45%">
          <stop offset="0%" stopColor="#C8FF00" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#C8FF00" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={B + 2} rx={hw * 0.9} ry="4" fill="#000" opacity="0.5" />
      <path d={d} fill="#1b202b" stroke="#3a4256" strokeWidth="1.2" />
      <path d={d} fill={`url(#${gid})`} />
      <path d={`M ${cx} ${T + 1} V ${split}`} stroke="#3a4256" strokeWidth="1" />
      <path
        d={`M ${cx - hw * 0.84} ${split + 3} Q ${cx} ${split - 4} ${cx + hw * 0.84} ${split + 3}`}
        fill="none"
        stroke="#3a4256"
        strokeWidth="1"
      />
      <rect x={cx - 2.6} y={T + L * 0.12} width="5.2" height="13" rx="2.6" fill="#0b0d12" stroke="#00E5FF" strokeOpacity="0.7" strokeWidth="1" />
      <circle cx={cx} cy={humpY} r="1.6" fill="#C8FF00" />
    </svg>
  );
}
