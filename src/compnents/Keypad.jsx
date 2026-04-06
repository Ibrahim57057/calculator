import React from "react";
import { Button } from "./Button";

export function Keypad({
  handleDelete,
  handleEquals,
  handleDot,
  handleNumber,
  handleOperator,
  handleReset,
}) {
  return (
    <div className="keypad">
      <Button type="number" onClick={() => handleNumber("7")}>
        7
      </Button>
      <Button type="number" onClick={() => handleNumber("8")}>
        8
      </Button>
      <Button type="number" onClick={() => handleNumber("9")}>
        9
      </Button>
      <Button type="del" onClick={handleDelete}>
        DEL
      </Button>

      <Button type="number" onClick={() => handleNumber("4")}>
        4
      </Button>
      <Button type="number" onClick={() => handleNumber("5")}>
        5
      </Button>
      <Button type="number" onClick={() => handleNumber("6")}>
        6
      </Button>
      <Button type="operator" onClick={() => handleOperator("+")}>
        +
      </Button>

      <Button type="number" onClick={() => handleNumber("1")}>
        1
      </Button>
      <Button type="number" onClick={() => handleNumber("2")}>
        2
      </Button>
      <Button type="number" onClick={() => handleNumber("3")}>
        3
      </Button>
      <Button type="operator" onClick={() => handleOperator("-")}>
        -
      </Button>

      <Button type="operator" onClick={handleDot}>
        .
      </Button>
      <Button type="number" onClick={() => handleNumber("0")}>
        0
      </Button>
      <Button type="operator" onClick={() => handleOperator("/")}>
        /
      </Button>
      <Button type="operator" onClick={() => handleOperator("x")}>
        x
      </Button>

      <Button type="reset" onClick={handleReset}>
        RESET
      </Button>
      <Button type="equals" onClick={handleEquals}>
        =
      </Button>
    </div>
  );
}
