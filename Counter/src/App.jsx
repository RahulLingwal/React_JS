import { useState } from "react";

function App() {
  let [counter, setCounter] = useState(1);

  function addValue() {
    setCounter(counter + 1);
  }

  function removeValue() {
    setCounter(counter - 1);
  }

  return (
    <>
      <h2>Counter Program</h2>
      <br />
      <h3>Count: {counter}</h3>
      <br />
      <button onClick={addValue}>Increase</button>
      <br />
      <button onClick={removeValue}>Decrease</button>
    </>
  );
}

export default App;
