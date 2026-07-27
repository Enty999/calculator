/**
 * Module CalculatorEngine: Quản lý trạng thái và logic tính toán của máy tính.
 * Đã tách biệt hoàn toàn logic nghiệp vụ khỏi giao diện DOM.
 */
import {
  add,
  subtract,
  multiply,
  divide,
  percentage,
  modulo,
  power,
} from "./math.js";

export class CalculatorEngine {
  constructor() {
    this.reset();
  }

  reset() {
    this.currentValue = "0";
    this.previousValue = null;
    this.operator = null;
    this.waitingForOperand = false;
    this.lastHistoryText = "";
  }

  getHistoryString() {
    if (this.lastHistoryText) {
      return this.lastHistoryText;
    }
    if (this.previousValue !== null && this.operator !== null) {
      return `${this.previousValue} ${this.operator}`;
    }
    return "";
  }

  compute(n1, op, n2) {
    switch (op) {
      case "+":
        return add(n1, n2);
      case "-":
        return subtract(n1, n2);
      case "×":
      case "*":
        return multiply(n1, n2);
      case "÷":
      case "/":
        return divide(n1, n2);
      case "%":
        return percentage(n1, n2);
      case "Mod":
        return modulo(n1, n2);
      case "xʸ":
      case "^":
        return power(n1, n2);
      default:
        return n2;
    }
  }

  inputDigit(digit) {
    this.lastHistoryText = "";
    if (this.waitingForOperand) {
      this.currentValue = digit === "." ? "0." : digit;
      this.waitingForOperand = false;
    } else {
      if (digit === "." && this.currentValue.includes(".")) return;
      if (this.currentValue === "0" && digit !== ".") {
        this.currentValue = digit;
      } else {
        this.currentValue += digit;
      }
    }
  }

  inputOperator(nextOperator) {
    this.lastHistoryText = "";
    const inputValue = parseFloat(this.currentValue);

    if (isNaN(inputValue)) return;

    if (this.operator && this.waitingForOperand) {
      this.operator = nextOperator;
      return;
    }

    if (this.previousValue === null) {
      this.previousValue = inputValue;
    } else if (this.operator) {
      const result = this.compute(this.previousValue, this.operator, inputValue);
      this.previousValue = result;
      this.currentValue = String(result);
    }

    this.waitingForOperand = true;
    this.operator = nextOperator;
  }

  executeEquals() {
    if (this.previousValue === null || this.operator === null) return;

    const inputValue = parseFloat(this.currentValue);
    this.lastHistoryText = `${this.previousValue} ${this.operator} ${inputValue} =`;

    const result = this.compute(this.previousValue, this.operator, inputValue);
    this.currentValue = String(result);
    this.previousValue = null;
    this.operator = null;
    this.waitingForOperand = true;

    return result;
  }

  deleteDigit() {
    this.lastHistoryText = "";
    if (this.waitingForOperand) return;
    if (
      this.currentValue.length === 1 ||
      (this.currentValue.length === 2 && this.currentValue.startsWith("-"))
    ) {
      this.currentValue = "0";
    } else {
      this.currentValue = this.currentValue.slice(0, -1);
    }
  }

  toggleSign() {
    this.lastHistoryText = "";
    if (this.currentValue === "0") return;
    this.currentValue = this.currentValue.startsWith("-")
      ? this.currentValue.slice(1)
      : "-" + this.currentValue;
  }
}
