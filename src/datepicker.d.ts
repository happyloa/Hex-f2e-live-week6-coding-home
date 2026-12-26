// vanillajs-datepicker 沒有提供型別，只宣告用到的部分。
declare module "vanillajs-datepicker/Datepicker" {
  export default class Datepicker {
    static locales: Record<string, unknown>;
    constructor(element: HTMLElement, options?: Record<string, unknown>);
    getDate(format: string): string | undefined;
  }
}
declare module "vanillajs-datepicker/locales/zh-TW" {
  const locale: Record<string, unknown>;
  export default locale;
}
