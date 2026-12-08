"use client";

import { useState, type FormEvent } from "react";
import { BadgePercent, DoorOpen, Ruler, Truck, X } from "lucide-react";
import { getMouse } from "@/data/mice";
import { useGripFit, type Shipping } from "@/lib/store";
import { useNav } from "@/lib/nav";
import { cx, fmtWon } from "@/lib/format";
import { MouseImage } from "@/components/MouseImage";
import { EmptyState, PageLoading } from "@/components/States";

const TRUST = [
  { icon: BadgePercent, title: "대여료 0원", desc: "목업·측정 시트 모두 무료" },
  { icon: Truck, title: "왕복 배송비만 부담", desc: "구매 시 배송비 전액 환급" },
  { icon: DoorOpen, title: "간편 문 앞 반납", desc: "파우치에 넣어 문 앞에 두기" },
];

type Errors = Partial<Record<keyof Shipping | "agree", string>>;

const formatPhone = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length < 4) return d;
  if (d.length < 8) return `${d.slice(0, 3)}-${d.slice(3)}`;
  return `${d.slice(0, 3)}-${d.slice(3, d.length - 4)}-${d.slice(-4)}`;
};

function validate(f: Shipping, agree: boolean): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "받는 분 이름을 2자 이상 입력해 주세요";
  if (!/^01[016789]-\d{3,4}-\d{4}$/.test(f.phone)) e.phone = "휴대폰 번호를 정확히 입력해 주세요 (예: 010-1234-5678)";
  if (f.address.trim().length < 8) e.address = "도로명 주소와 상세 주소를 함께 입력해 주세요";
  if (f.memo.length > 50) e.memo = "요청사항은 50자 이내로 입력해 주세요";
  if (!agree) e.agree = "개인정보 수집·이용에 동의해 주세요";
  return e;
}

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-zinc-300">
        {label} {optional && <span className="text-xs font-normal text-muted">(선택)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-xs text-coral">
          {error}
        </p>
      )}
    </div>
  );
}

const inputCls = (err?: string) =>
  cx(
    "h-12 w-full rounded-xl border bg-bg px-3.5 text-[16px] text-zinc-100 outline-none transition placeholder:text-zinc-600",
    err ? "border-coral/70 focus:border-coral" : "border-line focus:border-electric",
  );

export function CheckoutView() {
  const { push } = useNav();
  const hydrated = useGripFit((s) => s.hydrated);
  const kit = useGripFit((s) => s.kit);
  const toggleKit = useGripFit((s) => s.toggleKit);
  const placeOrder = useGripFit((s) => s.placeOrder);

  const [form, setForm] = useState<Shipping>({ name: "", phone: "", address: "", memo: "" });
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState(false);

  if (!hydrated) return <PageLoading />;
  if (kit.length === 0)
    return (
      <EmptyState
        title="키트에 담긴 목업이 없어요"
        desc="추천 결과에서 체험해 볼 마우스를 1~3개 담아주세요."
        cta="추천 결과 보기"
        href="/result"
      />
    );

  const mice = kit.map(getMouse).filter((m): m is NonNullable<typeof m> => !!m);
  const retail = mice.reduce((a, m) => a + m.price, 0);

  const set = (k: keyof Shipping) => (v: string) => {
    const next = { ...form, [k]: k === "phone" ? formatPhone(v) : v };
    setForm(next);
    if (touched) setErrors(validate(next, agree));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    const errs = validate(form, agree);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }
    placeOrder({ ...form, name: form.name.trim(), address: form.address.trim(), memo: form.memo.trim() });
    push("/feedback");
  };

  return (
    <div className="mx-auto max-w-xl px-4 pb-16 pt-6">
      <h1 className="text-2xl font-bold tracking-tight">무료 체험 세트 신청</h1>
      <p className="mt-1 text-sm text-muted">7일 동안 집에서 실물 크기로 쥐어보고 결정하세요.</p>

      {/* 키트 구성 */}
      <section className="card mt-5 p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold">키트 구성</h2>
          <span className="rounded-full bg-electric/10 px-2.5 py-0.5 text-xs font-semibold text-electric">7일 무료 체험</span>
        </div>
        <ul className="space-y-2">
          <li className="flex items-center gap-3 rounded-xl bg-surface-2 p-2.5">
            <span className="grid h-24 w-24 shrink-0 place-items-center rounded-xl border border-line bg-bg">
              <Ruler className="h-8 w-8 text-electric" />
            </span>
            <div className="flex-1">
              <p className="text-sm font-semibold">정밀 손 크기 측정 시트</p>
              <p className="num text-xs text-muted">× 1 · 기본 포함</p>
            </div>
            <span className="num text-sm font-semibold text-volt">0원</span>
          </li>
          {mice.map((m) => (
            <li key={m.id} className="flex items-center gap-3 rounded-xl bg-surface-2 p-2.5">
              <MouseImage mouse={m} compact />
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted">{m.brand}</p>
                <p className="truncate text-sm font-semibold">{m.name} 쉘 목업</p>
                <p className="num text-xs text-muted">
                  {m.dimensions.length}×{m.dimensions.width}×{m.dimensions.height}mm
                </p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="num text-sm font-semibold text-volt">0원</span>
                <button
                  type="button"
                  onClick={() => toggleKit(m.id)}
                  aria-label={`${m.name} 빼기`}
                  className="grid h-8 w-8 place-items-center rounded-lg text-zinc-500 hover:bg-white/5 hover:text-coral"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
        <div className="num mt-3 flex items-center justify-between border-t border-line pt-3 text-sm">
          <span className="text-muted">
            실물 구매 시 합계 <s>{fmtWon(retail)}</s>
          </span>
          <span className="font-bold">
            체험 비용 <span className="text-volt">0원</span>
          </span>
        </div>
      </section>

      {/* 신뢰 뱃지 */}
      <section className="mt-4 grid grid-cols-3 gap-2">
        {TRUST.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="card flex flex-col items-center gap-1.5 px-2 py-3 text-center">
            <Icon className="h-5 w-5 text-volt" />
            <p className="text-[12.5px] font-semibold leading-tight">{title}</p>
            <p className="text-[10.5px] leading-tight text-muted">{desc}</p>
          </div>
        ))}
      </section>

      {/* 배송지 */}
      <form onSubmit={onSubmit} noValidate className="card mt-4 space-y-4 p-4">
        <h2 className="text-sm font-semibold">배송지 입력</h2>
        <Field id="name" label="받는 분" error={errors.name}>
          <input id="name" autoComplete="name" className={inputCls(errors.name)} value={form.name}
            onChange={(e) => set("name")(e.target.value)} placeholder="홍길동"
            aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
        </Field>
        <Field id="phone" label="연락처" error={errors.phone}>
          <input id="phone" type="tel" inputMode="numeric" autoComplete="tel" className={cx(inputCls(errors.phone), "num")}
            value={form.phone} onChange={(e) => set("phone")(e.target.value)} placeholder="010-0000-0000"
            aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-err" : undefined} />
        </Field>
        <Field id="address" label="주소" error={errors.address}>
          <input id="address" autoComplete="street-address" className={inputCls(errors.address)} value={form.address}
            onChange={(e) => set("address")(e.target.value)} placeholder="도로명 주소, 상세 주소"
            aria-invalid={!!errors.address} aria-describedby={errors.address ? "address-err" : undefined} />
        </Field>
        <Field id="memo" label="요청사항" optional error={errors.memo}>
          <input id="memo" className={inputCls(errors.memo)} value={form.memo}
            onChange={(e) => set("memo")(e.target.value)} placeholder="예: 문 앞에 놓아주세요"
            aria-invalid={!!errors.memo} aria-describedby={errors.memo ? "memo-err" : undefined} />
        </Field>

        <label className="flex cursor-pointer items-start gap-2.5 pt-1">
          <input
            id="agree"
            type="checkbox"
            checked={agree}
            onChange={(e) => {
              setAgree(e.target.checked);
              if (touched) setErrors(validate(form, e.target.checked));
            }}
            className="mt-0.5 h-5 w-5 shrink-0 accent-[#C8FF00]"
          />
          <span className="text-[13px] text-zinc-300">
            배송을 위한 개인정보 수집·이용에 동의합니다 (필수)
            <span className="block text-xs text-muted">만 14세 미만은 보호자 동의 후 신청해 주세요.</span>
            {errors.agree && <span className="mt-1 block text-xs text-coral">{errors.agree}</span>}
          </span>
        </label>

        <button
          type="submit"
          className="flex h-14 w-full items-center justify-center rounded-2xl bg-volt text-[16px] font-bold text-black transition hover:brightness-110"
        >
          무료 체험 세트 신청 완료하기
        </button>
        <p className="text-center text-[11px] text-muted">데모 서비스입니다. 입력한 정보는 이 브라우저에만 저장돼요.</p>
      </form>
    </div>
  );
}
