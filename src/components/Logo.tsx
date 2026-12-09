/** SHELLAB 심볼: 좌우로 마주 본 두 개의 마우스 쉘 실루엣 */
export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round">
        <path d="M19 5 C7 12 7 36 19 43 C22 33 22 15 19 5 Z" />
        <path d="M29 5 C41 12 41 36 29 43 C26 33 26 15 29 5 Z" />
      </g>
    </svg>
  );
}

export function Wordmark({ withTagline = false }: { withTagline?: boolean }) {
  return (
    <span className="flex flex-col leading-none">
      <span className="text-[17px] font-extrabold tracking-[0.08em]">SHELLAB</span>
      {withTagline && (
        <span className="mt-1 hidden text-[9px] font-medium tracking-[0.14em] text-muted sm:block">
          ESPORTS GEAR FITTING LAB
        </span>
      )}
    </span>
  );
}
