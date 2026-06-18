import Callback from "./Component/Callback";
import Child from "./Component/Child";
import Memo from "./Component/Memo";
import { useCallback, useState } from "react";
import ColorRef from "./Component/ColorRef";
import TimerRef from "./Component/TimerRef";

function App() {
  const [count, setCount] = useState(0);

  const addValue = useCallback(() => {
    setCount(count + 1);
  }, [count]);

  return (
    <>
      {/* <Memo></Memo> */}

      {/* <h2>Counter Program</h2>
      <br />
      <h3>Count: {count}</h3>
      <br />
      <button onClick={addValue}>Increase</button>
      <br />
      <div>
        <Child name="Click me" handleClick={addValue}></Child>
      </div> */}

      {/* <Callback></Callback> */}

      {/* <ColorRef></ColorRef> */}

      <TimerRef></TimerRef>
    </>
  );
}

export default App;
