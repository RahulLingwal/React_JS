import React from "react";
import "./Button.css";

function Button(props) {
  return (
    <>
      <div className="container">
        <div>Count : {props.children}</div>
        <button onClick={props.handleClick}>{props.text}</button>
      </div>
    </>
  );
}

export default Button;
