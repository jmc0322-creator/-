export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="9" fill="#151922" stroke="#242A38" />
      <path d="M16 6c-4.4 0-7 3.3-7 8.2v4.6C9 23.6 12 26 16 26s7-2.4 7-7.2v-4.6C23 9.3 20.4 6 16 6Z" fill="none" stroke="#C8FF00" strokeWidth="2" />
      <path d="M16 6v6.5" stroke="#C8FF00" strokeWidth="2" strokeLinecap="round" />
      <circle cx="16" cy="18.5" r="1.6" fill="#00E5FF" />
    </svg>
  );
}
