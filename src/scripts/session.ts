// 示範登入：只記錄是否登入，不保存信箱與密碼。
const KEY = "coding-home:member";

export const isLoggedIn = () => {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
};

function save(member: boolean) {
  try {
    if (member) localStorage.setItem(KEY, "1");
    else localStorage.removeItem(KEY);
  } catch {
    // 瀏覽器停用儲存空間時，登入狀態不會保留。
  }
  document.dispatchEvent(new Event("session"));
}

export const login = () => save(true);
export const logout = () => save(false);
