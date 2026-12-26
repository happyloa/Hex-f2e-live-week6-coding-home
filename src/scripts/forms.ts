type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function validate(control: Control) {
  const { validity, dataset } = control;
  const placeholder = "placeholder" in control ? control.placeholder : "";
  const blank = !control.value.trim() && control.required;
  let message = "";
  if (blank)
    message = placeholder.startsWith("請")
      ? placeholder
      : (dataset.error ?? "請填寫這個欄位");
  else if (!validity.valid) message = dataset.error ?? "格式不正確";

  control.setAttribute("aria-invalid", String(Boolean(message)));
  const output = document.getElementById(`${control.id}-error`);
  if (output) output.textContent = message;
  return !message;
}

/** 檢查欄位並顯示中文提示，全部正確才執行 callback。資料不會送出。 */
export function onValidSubmit(
  form: HTMLFormElement,
  callback: (form: HTMLFormElement) => void,
) {
  form.noValidate = true;
  const controls = () => [...form.querySelectorAll<Control>(".field")];

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalid = controls().filter((control) => !validate(control));
    if (!invalid.length) return callback(form);
    invalid[0]!.focus({ preventScroll: true });
    invalid[0]!.scrollIntoView({ block: "center" });
  });
  // 出現提示之後，修改內容就立即重新檢查。
  form.addEventListener("input", ({ target }) => {
    const control = target as Control;
    if (control.getAttribute("aria-invalid") === "true") validate(control);
  });
}
