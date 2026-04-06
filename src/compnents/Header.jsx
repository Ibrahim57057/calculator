import React from "react";

export function Header({ theme, handleTheme }) {
  return (
    <div className="header">
      <h1 className="logo">calc</h1>

      <div className="theme-toggle">
        <span className="theme-label">THEME</span>

        <div className="theme-switcher">
          <div className="theme-numbers">
            <span onClick={() => handleTheme(1)}>1</span>
            <span onClick={() => handleTheme(2)}>2</span>
            <span onClick={() => handleTheme(3)}>3</span>
          </div>

          <div className="toggle-track">
            <div
              className={`toggle-thumb toggle-thumb-${theme}`}
              onClick={() => {
                if (theme === 1) handleTheme(2);
                else if (theme === 2) handleTheme(3);
                else handleTheme(1);
              }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}
