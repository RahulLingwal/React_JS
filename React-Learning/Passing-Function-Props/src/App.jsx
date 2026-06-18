import { useState } from "react";
import Button from "./Components/Button";
import Card from "./Components/Card";
import Card1 from "./Components/Card1";
import Card2 from "./Components/Card2";
import "./Components/Button.css";

function App() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  function increaseCounter() {
    setCount(count + 1);
  }

  return (
    <>
      {/*Props function Passing*/}
      <Button handleClick={increaseCounter} text="Click Me">
        <span>{count}</span>
      </Button>

      {/*Props Children Concept*/}
      <Card name="Rahul">
        <h1>Learning React</h1>
        <p> Trying to be consistent in this</p>
        <p>Will complete the course soon</p>
      </Card>

      <Card children="Rahul">
        This chlidern content will replace content inside Card's chlidern
        attribute.
      </Card>

      {/*State Lifting Concept*/}
      <Card1 variable={text} funct={setText}></Card1>
      <Card2 variable={text} funct={setText}></Card2>

      <div className="container" style={{ backgroundColor: "#34a0a4" }}>
        <div style={{ fontSize: "30px", color: "#012a4a" }}>
          State Lifting : Parent
        </div>

        <input type="text" onChange={(e) => setText(e.target.value)} />
        <p>Value of state change by Card1: {text}</p>
      </div>
    </>
  );
}

export default App;
