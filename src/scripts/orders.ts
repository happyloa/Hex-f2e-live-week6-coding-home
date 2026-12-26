import type { PaymentMethod } from "../data/payments";

/** 只保存課程與付款方式。姓名、電話、Email、地點與卡號都不會保存。 */
export interface Order {
  course: string;
  lessons: number;
  method: PaymentMethod;
  date: string;
}

const DRAFT = "coding-home:draft";
const ORDERS = "coding-home:orders";

function read<T>(storage: () => Storage, key: string, fallback: T): T {
  try {
    return JSON.parse(storage().getItem(key) ?? "null") ?? fallback;
  } catch {
    return fallback;
  }
}

export const draft = () =>
  read<Order | null>(() => sessionStorage, DRAFT, null);
export const saveDraft = (order: Order) =>
  sessionStorage.setItem(DRAFT, JSON.stringify(order));

export const orders = () => read<Order[]>(() => localStorage, ORDERS, []);
export const lastOrder = () => orders()[0];

export function completeOrder(order: Order) {
  localStorage.setItem(ORDERS, JSON.stringify([order, ...orders()]));
  sessionStorage.removeItem(DRAFT);
}
