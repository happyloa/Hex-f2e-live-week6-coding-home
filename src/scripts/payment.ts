import { findCourse, price } from "../data/courses";
import { isOffline, paymentName } from "../data/payments";
import { onValidSubmit } from "./forms";
import { completeOrder, draft } from "./orders";

const form = document.querySelector<HTMLFormElement>("#payment-form")!;
const order = draft();
const course = findCourse(order?.course);
const plan = course?.plans.find(({ lessons }) => lessons === order?.lessons);
const find = (name: string) =>
  form.querySelector<HTMLElement>(`[data-${name}]`)!;

// 沒有報名資料時，回到課程列表。
if (!order || !course || !plan) location.replace("/courses/");
else {
  const amount = plan.price * plan.lessons;
  find("total").textContent = price(amount);
  if (order.method === "installment")
    find("breakdown").textContent =
      `分 12 期，每期約 ${price(Math.ceil(amount / 12))}`;

  if (isOffline(order.method)) {
    const name = paymentName(order.method);
    const rows =
      order.method === "store"
        ? { 繳款代碼: "DEMO 0000 0000", 繳款期限: "3 天內" }
        : {
            銀行代碼: "000（示範）",
            轉入帳號: "0000-0000-0000",
            繳款期限: "3 天內",
          };
    find("title").textContent = name;
    find("offline-title").textContent = "請使用以下資訊繳款";
    for (const [label, value] of Object.entries(rows)) {
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.className = "text-soft";
      dt.textContent = label;
      dd.textContent = value;
      find("offline-rows").append(dt, dd);
    }
    // 移除卡片欄位，表單檢查才不會要求填寫。
    find("card").remove();
    find("offline").hidden = false;
    find("submit").textContent = "完成報名";
    document.querySelector("[data-step='2']")!.textContent = "取得繳款資訊";
    document.querySelector("[data-step='3']")!.textContent = "報名完成";
  } else setupCard();

  onValidSubmit(form, () => {
    completeOrder(order);
    location.assign("/checkout/success/");
  });
  // 完成後按上一頁時，瀏覽器可能直接還原這一頁，要避免重複報名。
  addEventListener("pageshow", (event) => {
    if (event.persisted && !draft()) location.replace("/courses/");
  });
}

function setupCard() {
  const field = (name: string) =>
    form.querySelector<HTMLInputElement>(`[name="${name}"]`)!;

  // 輸入時自動加上分隔號，並保留游標的位置。
  const group = (input: HTMLInputElement, size: number, max: number) =>
    input.addEventListener("input", () => {
      const before = input.value
        .slice(0, input.selectionStart ?? 0)
        .replace(/\D/g, "").length;
      const digits = input.value.replace(/\D/g, "").slice(0, max);
      input.value =
        digits.match(new RegExp(`\\d{1,${size}}`, "g"))?.join("-") ?? "";
      const caret = before + Math.max(0, Math.ceil(before / size) - 1);
      input.setSelectionRange(caret, caret);
    });
  group(field("card"), 4, 16);
  group(field("expiry"), 2, 4);

  const expiry = field("expiry");
  expiry.addEventListener("input", () => {
    const [month, year] = expiry.value.split("-").map(Number);
    // 卡片在到期月份的最後一天之前都有效。
    const expired =
      month && year && new Date(2000 + year, month, 1) <= new Date();
    expiry.setCustomValidity(expired ? "expired" : "");
  });
}
