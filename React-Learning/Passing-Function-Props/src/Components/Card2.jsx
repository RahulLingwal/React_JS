import React from "react";
import "./Button.css";

function Card2({ variable, funct }) {
  return (
    <>
      <div className="container" style={{ backgroundColor: "#132a13" }}>
        <div style={{ fontSize: "30px", color: "#ecf39e" }}>
          State Lifting : Card2
        </div>

        <input type="text" onChange={(e) => funct(e.target.value)} />
        <p>Value of state change by Card1: {variable}</p>
      </div>
    </>
  );
}

export default Card2;
