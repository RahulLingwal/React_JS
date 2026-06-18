import React from "react";
import { useRef } from "react";

function ColorRef() {
  const boxRef = useRef();

  function changeColor() {
    boxRef.current.style.backgroundColor = "red";
  }

  return (
    <>
      <div>
        <div className="box" ref={boxRef}>
          <h4>Hello world</h4>
        </div>
        <br />
        <br />
        <button onClick={changeColor}>Change Color</button>
      </div>
    </>
  );
}

export default ColorRef;
