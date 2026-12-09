/**
 * 손바닥 측정 가이드 SVG
 * ① 세로 Cyan 점선 화살표: 손목 첫 주름 ~ 중지 끝 (손 길이)
 * ② 가로 Volt Lime 점선 화살표: 엄지 포함 가장 넓은 폭 (손 너비)
 */
export function HandMeasureGuide({ length, width }: { length: number; width: number }) {
  // 손 윤곽 구성 요소 (오른손 손바닥 면, 엄지는 왼쪽)
  const parts = (
    <>
      <rect x="64" y="64" width="27" height="96" rx="13.5" />
      <rect x="95" y="40" width="28" height="118" rx="14" />
      <rect x="127" y="52" width="27" height="106" rx="13.5" />
      <rect x="158" y="88" width="23" height="78" rx="11.5" />
      <rect x="44" y="160" width="30" height="78" rx="15" transform="rotate(-36 66 236)" />
      <path d="M62 140 Q62 128 76 128 H168 Q182 128 182 142 V218 Q182 262 150 272 H96 Q64 262 62 226 Z" />
      <rect x="92" y="262" width="62" height="52" rx="6" />
    </>
  );

  return (
    <svg viewBox="0 0 280 330" className="h-auto w-full max-w-[300px]" role="img" aria-label="손 길이와 너비 측정 방법 그림">
      <defs>
        <marker id="arrC" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 1 L9 5 L0 9 Z" fill="#00E5FF" />
        </marker>
        <marker id="arrV" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 1 L9 5 L0 9 Z" fill="#C8FF00" />
        </marker>
        <linearGradient id="palm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f2533" />
          <stop offset="1" stopColor="#161a23" />
        </linearGradient>
      </defs>

      {/* 윤곽선: 굵은 선 위에 같은 도형을 채워 내부 겹침선을 지운다 */}
      <g fill="#3a4256" stroke="#3a4256" strokeWidth="5" strokeLinejoin="round">{parts}</g>
      <g fill="url(#palm)">{parts}</g>

      {/* 손바닥 주름 디테일 */}
      <g fill="none" stroke="#2c3344" strokeWidth="1.5" strokeLinecap="round">
        <path d="M80 176 Q120 168 172 186" />
        <path d="M74 204 Q110 196 150 214" />
        <path d="M100 150 Q96 200 120 252" />
      </g>

      {/* 손목 첫 주름 기준선 */}
      <line x1="84" y1="272" x2="162" y2="272" stroke="#00E5FF" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="3 3" />
      <text x="166" y="276" fontSize="10" fill="#00E5FF" fillOpacity="0.8">손목 첫 주름</text>

      {/* ① 손 길이 (세로) */}
      <line x1="109" y1="44" x2="109" y2="268" stroke="#00E5FF" strokeWidth="2.2" strokeDasharray="6 5" markerStart="url(#arrC)" markerEnd="url(#arrC)" />
      <line x1="95" y1="40" x2="123" y2="40" stroke="#00E5FF" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="3 3" />

      {/* ② 손 너비 (가로, 엄지 포함 최대폭) */}
      <line x1="14" y1="198" x2="186" y2="198" stroke="#C8FF00" strokeWidth="2.2" strokeDasharray="6 5" markerStart="url(#arrV)" markerEnd="url(#arrV)" />

      {/* 수치 라벨 */}
      <g fontFamily="inherit">
        <rect x="190" y="104" width="84" height="44" rx="8" fill="#0B0D12" stroke="#00E5FF" strokeOpacity="0.5" />
        <text x="200" y="121" fontSize="10" fill="#00E5FF">① 손 길이</text>
        <text x="200" y="140" fontSize="15" fontWeight="700" fill="#fff" style={{ fontVariantNumeric: "tabular-nums" }}>{length.toFixed(1)} cm</text>

        <rect x="190" y="206" width="84" height="44" rx="8" fill="#0B0D12" stroke="#C8FF00" strokeOpacity="0.5" />
        <text x="200" y="223" fontSize="10" fill="#C8FF00">② 손 너비</text>
        <text x="200" y="242" fontSize="15" fontWeight="700" fill="#fff" style={{ fontVariantNumeric: "tabular-nums" }}>{width.toFixed(1)} cm</text>
      </g>
    </svg>
  );
}
