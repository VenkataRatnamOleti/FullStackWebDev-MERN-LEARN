import { useEffect, useState } from "react";

export default function Counter() {
  let [countx, setCountx] = useState(0);
  let [county, setCounty] = useState(0);

  let incCounterx = () => {
    setCountx((prevCount) => {
      return prevCount + 1;
    });
  };

  let incCountery = () => {
    setCounty((prevCount) => {
      return prevCount + 1;
    });
  };

  //   useEffect(() => {
  //     console.log("This is useEffect");
  //   }, []);

  useEffect(() => {
    console.log("Only for X Counter");
  }, [countx]);

  return (
    <div>
      <h3>countx = {countx}</h3>
      <button onClick={incCounterx}>+1</button>
      <h3>county = {county}</h3>
      <button onClick={incCountery}>+1</button>
    </div>
  );
}
