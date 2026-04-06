import React, { useState } from "react";
import ReactDom from "react-dom";
import "./App.css";
import { Header } from "./compnents/Header";
import { Display } from "./compnents/Display";
import { Keypad } from "./compnents/Keypad";

export default function App() {
  const [display, setDisplay] = useState("0");
  const [operator, setOperator] = useState("");
  const [firstNumber, setFirstNumber] = useState("");
  const [theme, setTheme] = useState(1);

  // Handle number clicks
  const handleNumber = function (value) {
    if (display === "0") {
      setDisplay(value);
    } else {
      setDisplay(display + value);
    }
  };
  // Handle decimal point

  const handleDot = function () {
    if (display.includes(".")) return;
    setDisplay(display + ".");
  };
  // Handle operator clicks
  const handleOperator = function (value) {
    setOperator(value);
    setFirstNumber(display);
    setDisplay(display + " " + value + " ");
  };

  // Handle Del
  const handleDelete = function () {
    if (display.length === 1) {
      setDisplay("0");
    } else {
      setDisplay(display.slice(0, -1));
    }
  };
  // handle reset
  const handleReset = function () {
    setDisplay("0");
    setOperator("");
    setFirstNumber("");
  };
  // handle equals
  const handleEquals = function () {
    const num1 = parseFloat(firstNumber);
    const num2 = parseFloat(display.split(" ").pop());

    let result;
    if (operator === "+") result = num1 + num2;
    if (operator === "-") result = num1 - num2;
    if (operator === "x") result = num1 * num2;
    if (operator === "/") result = num1 / num2;

    setDisplay(String(parseFloat(result.toFixed(10))));
    setOperator("");
    setFirstNumber("");
  };

  const handleTheme = function (themeNumber) {
    setTheme(themeNumber);
  };

  return (
    <div className={`app theme-${theme}`}>
      <div className="calculator">
        <Header theme={theme} handleTheme={handleTheme} />
        <Display display={display} />
        <Keypad
          handleNumber={handleNumber}
          handleOperator={handleOperator}
          handleDelete={handleDelete}
          handleReset={handleReset}
          handleEquals={handleEquals}
          handleDot={handleDot}
        />
      </div>
    </div>
  );
}
