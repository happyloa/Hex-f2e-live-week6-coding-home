import "vanillajs-datepicker/css/datepicker.css";
import Datepicker from "vanillajs-datepicker/Datepicker";
import zhTW from "vanillajs-datepicker/locales/zh-TW";
import { price } from "../data/courses";
import type { PaymentMethod } from "../data/payments";
import { onValidSubmit } from "./forms";
import { draft, saveDraft } from "./orders";

const form = document.querySelector<HTMLFormElement>("#checkout-form")!;
const plan = form.querySelector<HTMLSelectElement>('[name="plan"]')!;
const date = form.querySelector<HTMLInputElement>('[name="date"]')!;
const total = form.querySelector("[data-total]")!;
const breakdown = form.querySelector("[data-breakdown]")!;
const course = form.dataset.course!;

function updateTotal() {
  const lessons = Number(plan.value);
  const unit = Number(plan.selectedOptions[0]!.dataset.price);
  total.textContent = price(unit * lessons);
  breakdown.textContent = lessons > 1 ? `每堂 ${price(unit)} × ${lessons}` : "";
}

// 從付款頁返回時，帶回剛才的選擇。
const saved = draft();
const lessons =
  new URLSearchParams(location.search).get("plan") ??
  (saved?.course === course ? String(saved.lessons) : null);
if ([...plan.options].some((option) => option.value === lessons))
  plan.value = lessons!;
plan.addEventListener("change", () => {
  updateTotal();
  // 網址也記住選擇，返回或重新整理時才不會變回原本的堂數。
  history.replaceState(null, "", `?plan=${plan.value}`);
});
updateTotal();
// 瀏覽器返回上一頁時會自動還原選單，金額也要跟著更新。
addEventListener("pageshow", updateTotal);

const day = (offset: number) => {
  const value = new Date();
  value.setHours(0, 0, 0, 0);
  value.setDate(value.getDate() + offset);
  return value;
};
const minDate = day(1);
const maxDate = day(180);

Object.assign(Datepicker.locales, zhTW);
const picker = new Datepicker(date, {
  autohide: true,
  format: "yyyy-mm-dd",
  language: "zh-TW",
  maxDate,
  minDate,
  nextArrow: "»",
  prevArrow: "«",
  weekStart: 0,
});
date.addEventListener("changeDate", () =>
  date.dispatchEvent(new Event("input", { bubbles: true })),
);

onValidSubmit(form, () => {
  saveDraft({
    course,
    lessons: Number(plan.value),
    method: new FormData(form).get("method") as PaymentMethod,
    date: picker.getDate("yyyy-mm-dd") as string,
  });
  location.assign("/checkout/payment/");
});
