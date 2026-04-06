import React from "react";

export function Display({ display }) {
  return (
    <div className="display">
      <input className="display-number" type="text" value={display} readOnly />
    </div>
  );
}
