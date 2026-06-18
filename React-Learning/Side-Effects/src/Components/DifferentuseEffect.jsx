import React from "react";
import { useState, useEffect } from "react";

function DifferentuseEffect() {
  const [count, setCount] = useState(0);
  const [decrease, setDecreaseCount] = useState(50);

  function addValue() {
    setCount(count + 1);
  }

  function subValue() {
    setDecreaseCount(decrease - 1);
  }

  //   useEffect(() => {
  //     alert("This will run on every render.");
  //   });

  //   useEffect(() => {
  //     alert("This will run on first render only.");
  //   }, []);

  //   useEffect(() => {
  //     alert("This will run when count is increased.");
  //   }, [count]);

  useEffect(() => {
    alert("This will run when count is increased.");
    return () => {
      alert("count value unmounted");
    };
  }, [count]);

  return (
    <>
      <h2>Counter Program</h2>
      <br />
      <h3>Count: {count}</h3>
      <br />
      <button onClick={addValue}>Increase</button>
      <br />
      <br />
      <h3>Decreasing: {decrease}</h3>
      <br />
      <button onClick={subValue}>Decrease</button>
    </>
  );
}

export default DifferentuseEffect;
