import { useState } from "react";

export default function Button() {
  const [count, setCount] = useState(0);


  const increaseButton = () => {
    const updateButton = count + 1;
    setCount(updateButton);
  };

  const decreaseButton = () => {
    const updateButton = count -1;
    if (count === 0) return;
    setCount(updateButton);
  };

  const resetButton=()=>{
    setCount(0)
  }

  return (
    <div>
      <h3>count:{count}</h3>
      <button onClick={increaseButton}>increasing</button>
      <button onClick={decreaseButton}>decreasing</button>
      <button onClick={resetButton}>reset</button>
    </div>
  );
}
