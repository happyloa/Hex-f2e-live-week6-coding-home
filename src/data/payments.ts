export const paymentMethods = [
  { id: "card", name: "信用卡付款" },
  { id: "store", name: "超商繳款" },
  { id: "atm", name: "ATM轉帳" },
  { id: "installment", name: "12期分期付款" },
] as const;

export type PaymentMethod = (typeof paymentMethods)[number]["id"];

export const paymentName = (id: PaymentMethod) =>
  paymentMethods.find((method) => method.id === id)!.name;

/** 超商和 ATM 沒有線上刷卡，之後才繳款。 */
export const isOffline = (id: PaymentMethod) => id === "store" || id === "atm";
