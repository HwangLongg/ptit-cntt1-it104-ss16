import React, { useState } from "react";
import "../stype/ThemeSwitcher.css";

const ThemeSwitcher: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={isDarkMode ? "container dark" : "container light"}>
      <h2>
        {isDarkMode ? "🌙 Chế độ Tối đang bật" : "☀️ Chế độ Sáng đang bật"}
      </h2>
      <button onClick={toggleTheme} className="btn-switch">
        Chuyển theme
      </button>
    </div>
  );
};

export default ThemeSwitcher;
