import React, { useContext } from "react";
import { DataContext } from "../../App";
import { ThemeContext } from "../../App";

import "./Child.css";

function ChildC() {
  const data = useContext(DataContext);
  const { theme, setTheme } = useContext(ThemeContext);

  function handleClick() {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  }

  return (
    <>
      <div className="container">
        <h1>ChildC</h1>
        <br />
        <div>
          Data From App Component : <span>{data.name}</span>
        </div>
        <br />
        <br />
        <button onClick={handleClick}>Change Theme</button>
      </div>
    </>
  );
}

export default ChildC;
