import React, { useState, useEffect } from "react";

function TimerComponent() {
  const [seconds, setSeconds] = useState(0);
  const [start, setStart] = useState(false);

  useEffect(() => {
    if (!start) return;
    const intervalId = setInterval(() => {
      console.log("setInterval executed");
      setSeconds((prevSeconds) => prevSeconds + 1);
    }, 1000);

    return () => {
      alert("Time to stop");
      clearInterval(intervalId);
    };
  }, [start]);
  //it will run only on first render

  return (
    <div>
      <h1>Seconds: {seconds}</h1>
      <br />
      <button onClick={() => setStart(true)}>Start</button>
      <br />
      <br />
      <button onClick={() => setStart(false)}>Stop</button>
      <br />
      <br />
      <button
        onClick={() => {
          (setStart(false), setSeconds(0));
        }}
      >
        Reset
      </button>
    </div>
  );
}

export default TimerComponent;
