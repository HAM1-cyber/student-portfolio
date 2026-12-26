
import React, { useState } from "react";

function Counter() {

  const [count, setCount] = useState(0);

  // Increase counter
  const increaseCounter = () => {
    setCount(count + 1);
  };

  // Decrease counter
  const decreaseCounter = () => {
    setCount(count - 1);
  };

  // Reset counter
  const resetCounter = () => {
    setCount(0);
  };

  return (
    <div style={{ textAlign: "center" }}>

      <h2>Counter Application</h2>

      <h1 style={{ fontSize: "45px", color: "#2980b9" }}>
        {count}
      </h1>

      <button
        onClick={increaseCounter}
        style={buttonStyle}
      >
        Increase
      </button>

      <button
        onClick={decreaseCounter}
        style={buttonStyle}
      >
        Decrease
      </button>

      <button
        onClick={resetCounter}
        style={buttonStyle}
      >
        Reset
      </button>

    </div>
  );
}

const buttonStyle = {
  padding: "12px 22px",
  margin: "8px",
  backgroundColor: "#3498db",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

export default Counter;
