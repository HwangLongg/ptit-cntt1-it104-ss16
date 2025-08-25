import React, { useState } from "react";

const B4: React.FC = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2>Số lần click: {count}</h2>
      <button 
        onClick={handleClick} 
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          border: "none",
          borderRadius: "5px",
          backgroundColor: "#0d6efd",
          color: "white",
          cursor: "pointer"
        }}
      >
        Click me
      </button>
    </div>
  );
};

export default B4;
