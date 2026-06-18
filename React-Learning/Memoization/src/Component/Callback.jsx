import React from "react";
import { useCallback, useState, useEffect, useRef } from "react";

function Callback() {
  let [value, setValue] = useState(0);
  let [text, setText] = useState(0);

  let createFunction = useCallback(() => {
    let num = 1;
    console.log("createFuntions runs");
    return num * 2;
  }, [value]);

  let prevFunction = useRef(null);

  useEffect(() => {
    if (prevFunction.current) {
      if (prevFunction.current === createFunction) {
        console.log("Function is not recreated.");
      } else {
        console.log("Function is recreated.");
      }
    }
    prevFunction.current = createFunction;
    console.log("Assign reference of createFunction");
  }, [createFunction, text]);

  return (
    <>
      <div>
        <h3>Value : {value}</h3>
        <br />
        <button onClick={() => setValue(value + 1)}>Click</button>
        <br />
        <br />
        <input type="text" onChange={(e) => setText(e.target.value)} />
        <br />
        <br />
        <h4>{text}</h4>
      </div>
    </>
  );
}

export default Callback;
