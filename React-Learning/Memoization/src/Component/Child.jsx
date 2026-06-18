import React from "react";

let Child = React.memo((props) => {
  console.log("Child Component got rendered");
  return (
    <>
      <button onClick={props.handleClick}>{props.name}</button>
    </>
  );
});

export default Child;
