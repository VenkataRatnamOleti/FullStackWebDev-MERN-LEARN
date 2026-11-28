import { useEffect, useState } from "react";

export default function Counter() {
  let [count, setCount] = useState(0);
  let incCounter = () => {
    setCount((prevCount) => {
      return prevCount + 1;
    });
  };

  useEffect(() => {
    console.log("This is useEffect");
  });
  return (
    <div>
      <h3>count = {count}</h3>
      <button onClick={incCounter}>+1</button>
    </div>
  );
}
