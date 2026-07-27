import { CalculatorEngine } from "./modules/calculatorEngine.js";
import { updateDisplay, triggerButtonAnimation } from "./modules/ui.js";

// Khởi tạo instance engine máy tính
const calc = new CalculatorEngine();

// Đồng bộ giao diện người dùng theo trạng thái engine
const renderUI = (isError = false, errorMessage = "") => {
  if (isError) {
    updateDisplay(errorMessage, calc.getHistoryString(), true);
  } else {
    updateDisplay(calc.currentValue, calc.getHistoryString(), false);
  }
};

// Xử lý các hành động người dùng
const dispatchAction = (action, payload = null) => {
  try {
    switch (action) {
      case "digit":
        calc.inputDigit(payload);
        renderUI();
        break;

      case "operator":
        calc.inputOperator(payload);
        renderUI();
        break;

      case "equals":
        calc.executeEquals();
        renderUI();
        break;

      case "clear":
        calc.reset();
        renderUI();
        break;

      case "delete":
        calc.deleteDigit();
        renderUI();
        break;

      case "toggle-sign":
        calc.toggleSign();
        renderUI();
        break;
    }
  } catch (err) {
    renderUI(true, err.message);
    calc.reset();
  }
};

// 1. Sự kiện CLICK trên giao diện bàn phím (Event Delegation)
const keypadEl = document.querySelector(".keypad");
if (keypadEl) {
  keypadEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    if (btn.classList.contains("btn-num")) {
      dispatchAction("digit", btn.dataset.val);
    } else if (btn.dataset.action === "operator") {
      dispatchAction("operator", btn.dataset.op);
    } else if (btn.dataset.action === "equals") {
      dispatchAction("equals");
    } else if (btn.dataset.action === "clear") {
      dispatchAction("clear");
    } else if (btn.dataset.action === "delete") {
      dispatchAction("delete");
    } else if (btn.dataset.action === "toggle-sign") {
      dispatchAction("toggle-sign");
    }
  });
}

// 2. Map phím vật lý tới các nút trên màn hình để tạo hiệu ứng bấm
const getKeyButtonElement = (key) => {
  if (key >= "0" && key <= "9") return document.querySelector(`.btn-num[data-val="${key}"]`);
  if (key === "." || key === ",") return document.querySelector('.btn-num[data-val="."]');
  if (key === "+") return document.querySelector('.btn-op[data-op="+"]');
  if (key === "-") return document.querySelector('.btn-op[data-op="-"]');
  if (key === "*") return document.querySelector('.btn-op[data-op="×"]');
  if (key === "/") return document.querySelector('.btn-op[data-op="÷"]');
  if (key === "%") return document.querySelector('.btn-op[data-op="%"]');
  if (key === "Enter" || key === "=") return document.querySelector('.btn-equals');
  if (key === "Backspace") return document.querySelector('.btn-func[data-action="delete"]');
  if (key === "Escape" || key.toLowerCase() === "c") return document.querySelector('.btn-func[data-action="clear"]');
  return null;
};

// 3. Sự kiện gõ BÀN PHÍM VẬ LÝ (Keyboard shortcuts)
document.addEventListener("keydown", (e) => {
  const btnEl = getKeyButtonElement(e.key);
  if (btnEl) triggerButtonAnimation(btnEl);

  if (e.key >= "0" && e.key <= "9") dispatchAction("digit", e.key);
  else if (e.key === "." || e.key === ",") dispatchAction("digit", ".");
  else if (e.key === "+") dispatchAction("operator", "+");
  else if (e.key === "-") dispatchAction("operator", "-");
  else if (e.key === "*") dispatchAction("operator", "×");
  else if (e.key === "/") {
    e.preventDefault();
    dispatchAction("operator", "÷");
  } else if (e.key === "%") dispatchAction("operator", "%");
  else if (e.key === "Enter" || e.key === "=") {
    e.preventDefault();
    dispatchAction("equals");
  } else if (e.key === "Backspace") dispatchAction("delete");
  else if (e.key === "Escape" || e.key.toLowerCase() === "c") dispatchAction("clear");
});

// Hiển thị ban đầu khi tải trang
renderUI();



