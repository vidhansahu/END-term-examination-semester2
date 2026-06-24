 import React, { useState } from "react";

function App() {
  const [num, setNum] = useState("");

  const calculateFactorial = (n) => {
    if (n < 0) return "Factorial not defined";
    if (n === 0 || n === 1) return 1;

    let fact = 1;
    for (let i = 2; i <= n; i++) {
      fact *= i;
    }
    return fact;
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Factorial Calculator</h1>

      <input
        type="number"
        value={num}
        placeholder="Enter a number"
        onChange={(e) => setNum(e.target.value)}
      />

      <h2>
        {num === ""
          ? "Enter a number"
          : `Factorial = ${calculateFactorial(Number(num))}`}
      </h2>
    </div>
  );
}

export default App;
