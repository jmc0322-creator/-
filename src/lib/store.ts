"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { DiagnosisInput } from "./matcher";

export const KIT_MAX = 3;

export interface Rating {
  fit: number;
  wrist: number;
  aim: number;
}

export interface Shipping {
  name: string;
  phone: string;
  address: string;
  memo: string;
}

export interface Order {
  id: string;
  createdAt: string;
  mouseIds: string[];
  shipping: Shipping;
}

interface GripFitState {
  diagnosis: DiagnosisInput | null;
  kit: string[];
  orders: Order[];
  /** orderId → mouseId → 평가 */
  ratings: Record<string, Record<string, Rating>>;
  hydrated: boolean;
  setDiagnosis: (d: DiagnosisInput) => void;
  /** 성공 시 true, 최대 개수 초과 시 false */
  toggleKit: (id: string) => boolean;
  clearKit: () => void;
  placeOrder: (shipping: Shipping) => Order;
  rate: (orderId: string, mouseId: string, key: keyof Rating, value: number) => void;
}

export const useGripFit = create<GripFitState>()(
  persist(
    (set, get) => ({
      diagnosis: null,
      kit: [],
      orders: [],
      ratings: {},
      hydrated: false,
      setDiagnosis: (diagnosis) => set({ diagnosis }),
      toggleKit: (id) => {
        const { kit } = get();
        if (kit.includes(id)) {
          set({ kit: kit.filter((k) => k !== id) });
          return true;
        }
        if (kit.length >= KIT_MAX) return false;
        set({ kit: [...kit, id] });
        return true;
      },
      clearKit: () => set({ kit: [] }),
      placeOrder: (shipping) => {
        const now = new Date();
        const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
        const order: Order = {
          id: `GF-${stamp}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
          createdAt: now.toISOString(),
          mouseIds: get().kit,
          shipping,
        };
        set((s) => ({ orders: [order, ...s.orders], kit: [] }));
        return order;
      },
      rate: (orderId, mouseId, key, value) =>
        set((s) => {
          const forOrder = s.ratings[orderId] ?? {};
          const cur = forOrder[mouseId] ?? { fit: 0, wrist: 0, aim: 0 };
          return {
            ratings: { ...s.ratings, [orderId]: { ...forOrder, [mouseId]: { ...cur, [key]: value } } },
          };
        }),
    }),
    {
      name: "gripfit-v1",
      storage: createJSONStorage(() => localStorage),
      // 정적 프리렌더와 클라이언트 상태가 어긋나지 않도록 마운트 후 수동으로 복원
      skipHydration: true,
      partialize: ({ diagnosis, kit, orders, ratings }) => ({ diagnosis, kit, orders, ratings }),
    },
  ),
);

/** 앱 루트에서 한 번 호출: localStorage에서 상태 복원 */
export async function rehydrateStore() {
  try {
    await useGripFit.persist.rehydrate();
  } catch {
    // localStorage 접근 불가(사파리 프라이빗 모드 등)여도 앱은 동작
  }
  useGripFit.setState({ hydrated: true });
}
