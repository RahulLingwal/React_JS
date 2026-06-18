import React from "react";
import "./Button.css";

function Card1({ variable, funct }) {
  return (
    <>
      <div className="container" style={{ backgroundColor: "#4f772d" }}>
        <div style={{ fontSize: "30px", color: "#132a13" }}>
          State Lifting : Card1
        </div>

        <input type="text" onChange={(e) => funct(e.target.value)} />
        <p>Value of state change by Card1: {variable}</p>
      </div>
    </>
  );
}

export default Card1;
