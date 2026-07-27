/**
 * Module Math: Cung cấp các hàm tính toán số học chuẩn xác.
 */

// Hàm xử lý sai số hiển thị số thực của JS (ví dụ 0.1 + 0.2 = 0.30000000000000004)
const fixPrecision = (num) => {
  if (typeof num !== "number" || !isFinite(num)) return num;
  return parseFloat(num.toFixed(10));
};

/** @param {number} a @param {number} b */
export const add = (a, b) => fixPrecision(a + b);

/** @param {number} a @param {number} b */
export const subtract = (a, b) => fixPrecision(a - b);

/** @param {number} a @param {number} b */
export const multiply = (a, b) => fixPrecision(a * b);

/** @param {number} a @param {number} b */
export const divide = (a, b) => {
  if (b === 0) {
    throw new Error("Không thể chia cho 0!");
  }
  return fixPrecision(a / b);
};

/** @param {number} a @param {number} b */
export const percentage = (a, b) => {
  return fixPrecision((a * b) / 100);
};

/** @param {number} a @param {number} b */
export const modulo = (a, b) => {
  if (b === 0) {
    throw new Error("Không thể chia lấy dư cho 0!");
  }
  return fixPrecision(a % b);
};

/** @param {number} a @param {number} b */
export const power = (a, b) => fixPrecision(Math.pow(a, b));


