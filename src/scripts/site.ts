import { login, isLoggedIn } from "./session";
import { onValidSubmit } from "./forms";

const root = document.documentElement;
const menu = document.querySelector<HTMLElement>("#site-menu")!;
const menuButton = document.querySelector<HTMLButtonElement>(
  '[aria-controls="site-menu"]',
)!;
const dialog = document.querySelector<HTMLDialogElement>("#login-dialog")!;
const toast = document.querySelector<HTMLElement>("#toast")!;

// 手機選單
function setMenu(open: boolean) {
  menu.toggleAttribute("data-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "關閉選單" : "開啟選單");
}
const isMenuOpen = () => menu.hasAttribute("data-open");

menuButton.addEventListener("click", () => setMenu(!isMenuOpen()));
document.addEventListener("click", ({ target }) => {
  const element = target as Element;
  if (isMenuOpen() && !element.closest('[aria-controls="site-menu"]'))
    setMenu(false);
});
document.addEventListener("keydown", ({ key }) => {
  if (key !== "Escape" || !isMenuOpen()) return;
  setMenu(false);
  menuButton.focus();
});

// 登入視窗開啟時鎖住捲動，並補回捲軸的寬度，避免版面位移。
function openLogin() {
  const scrollbar = innerWidth - root.clientWidth;
  root.style.paddingRight = `${scrollbar}px`;
  root.style.overflow = "hidden";
  dialog.showModal();
}
dialog.addEventListener("close", () => {
  root.style.paddingRight = "";
  root.style.overflow = "";
});
dialog
  .querySelector("[data-close]")!
  .addEventListener("click", () => dialog.close());

// 按下與放開都在背景上才關閉，從欄位拖曳到背景不算。
let pressedBackdrop = false;
dialog.addEventListener("pointerdown", ({ target }) => {
  pressedBackdrop = target === dialog;
});
dialog.addEventListener("click", ({ target }) => {
  if (pressedBackdrop && target === dialog) dialog.close();
});

document
  .querySelectorAll("[data-login]")
  .forEach((button) => button.addEventListener("click", openLogin));

function refreshAccount() {
  const member = isLoggedIn();
  document
    .querySelectorAll<HTMLElement>("header [data-login]")
    .forEach((button) => (button.hidden = member));
  document
    .querySelectorAll<HTMLElement>("[data-account]")
    .forEach((link) => (link.hidden = !member));
}

let toastTimer = 0;
function showToast(message: string) {
  toast.textContent = message;
  toast.toggleAttribute("data-show", true);
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(
    () => toast.toggleAttribute("data-show", false),
    3000,
  );
}

function finishLogin() {
  login();
  dialog.close();
  showToast("登入成功");
}
onValidSubmit(
  document.querySelector<HTMLFormElement>("#login-form")!,
  (form) => {
    form.reset();
    finishLogin();
  },
);
dialog
  .querySelectorAll("[data-social]")
  .forEach((button) => button.addEventListener("click", finishLogin));

document.addEventListener("session", refreshAccount);
addEventListener("pageshow", refreshAccount);
refreshAccount();

// 捲動進場。已經在畫面內的內容不做動畫，避免載入時閃爍。
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("is-visible");
        observer.unobserve(target);
      }
    },
    { rootMargin: "0px 0px -6% 0px" },
  );
  document.querySelectorAll("[data-reveal]").forEach((element) => {
    if (element.getBoundingClientRect().top < innerHeight)
      element.classList.add("is-visible");
    else observer.observe(element);
  });
  root.classList.add("js-reveal");
}
