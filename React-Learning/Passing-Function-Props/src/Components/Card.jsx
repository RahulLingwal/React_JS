import React from "react";
import "./Button.css";

function Card({ name, children }) {
  return (
    <>
      <div className="container">
        <div>{name}</div>
        <div>{children}</div>
      </div>
    </>
  );
}

export default Card;
