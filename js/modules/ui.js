/**
 * Module UI: Đảm nhận việc cập nhật giao diện LCD và hiệu ứng phím bấm.
 */

/**
 * Cập nhật màn hình LCD máy tính
 * @param {string|number} mainValue Giá trị màn hình chính
 * @param {string} historyText Chuỗi lịch sử phép tính
 * @param {boolean} isError Cờ báo lỗi
 */
export const updateDisplay = (mainValue, historyText = "", isError = false) => {
  const mainEl = document.getElementById("mainDisplay");
  const historyEl = document.getElementById("historyDisplay");

  if (historyEl) {
    historyEl.textContent = historyText;
  }

  if (mainEl) {
    if (isError) {
      mainEl.textContent = mainValue;
      mainEl.classList.add("error");
    } else {
      mainEl.classList.remove("error");
      mainEl.textContent = formatDisplayNumber(mainValue);
    }
  }
};

/**
 * Tạo hiệu ứng nhấn phím thị giác khi người dùng gõ từ bàn phím vật lý
 * @param {HTMLElement} btn Element nút bấm
 */
export const triggerButtonAnimation = (btn) => {
  if (!btn) return;
  btn.classList.add("active");
  setTimeout(() => btn.classList.remove("active"), 120);
};

/**
 * Định dạng số hiển thị trên màn hình LCD
 * @param {string|number} val
 */
const formatDisplayNumber = (val) => {
  if (val === "" || val === null || val === undefined) return "0";
  if (typeof val === "string" && (val.endsWith(".") || val === "-")) return val;

  const num = parseFloat(val);
  if (isNaN(num)) return val;

  const strVal = num.toString();
  // Nếu độ dài vượt quá giới hạn màn hình
  if (strVal.length > 12) {
    if (!Number.isInteger(num)) {
      return Number(num.toFixed(6)).toString();
    }
    return num.toExponential(4);
  }

  return strVal;
};



