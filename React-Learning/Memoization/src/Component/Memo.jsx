import React from "react";
import { useState, useMemo } from "react";

function Memo() {
  let [counter, setCounter] = useState(1);
  let [input, setInput] = useState("");

  function expensiveTask(num) {
    console.log("Expensive task");
    for (let i = 0; i < 100000; i++) {
      console.log(i);
    }
    return num * 2;
  }
  // let double = expensiveTask(input);

  let double = useMemo(() => expensiveTask(input), [input]);

  return (
    <>
      <>
        <h2>Counter Program</h2>
        <br />
        <h3>Count: {counter}</h3>
        <br />
        <button onClick={() => setCounter(counter + 1)}>Increase</button>
        <br />
        <button onClick={() => setCounter(counter - 1)}>Decrease</button>
        <br />
        <br />

        <input type="text" onChange={(e) => setInput(e.target.value)} />
        <br />
        <h4>Input: {input}</h4>
        <br />

        <h4>Double Value: {double}</h4>
      </>
    </>
  );
}

export default Memo;
