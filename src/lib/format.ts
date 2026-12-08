export const fmtWon = (n: number) => `${n.toLocaleString("ko-KR")}원`;
export const fmtMm = (n: number) => `${Number.isInteger(n) ? n : n.toFixed(1)}`;
export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
