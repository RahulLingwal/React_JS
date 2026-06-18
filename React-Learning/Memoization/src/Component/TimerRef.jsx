import React from "react";
import { useState, useRef } from "react";

function TimerRef() {
  const [second, setSecond] = useState(0);
  const [minute, setMinute] = useState(0);
  const [hour, sethour] = useState(0);

  const timeRef = useRef(null);

  //   function startTime() {
  //     timeRef.current = setInterval(() => {
  //       setSecond((second) => second + 1);
  //     }, 1000);
  //   }

  //   ------------------------------------------------------
  //   function startTime() {
  //     if (timeRef.current) return; // Prevent multiple intervals

  //     timeRef.current = setInterval(() => {
  //       setSecond((prevSecond) => {
  //         const newSecond = prevSecond + 1;

  //         if (newSecond === 60) {
  //           setMinute((prevMinute) => {
  //             const newMinute = prevMinute + 1;

  //             if (newMinute === 60) {
  //               setHour((prevHour) => prevHour + 1);
  //               return 0;
  //             }
  //             return newMinute;
  //           });
  //           return 0;
  //         }
  //         return newSecond;
  //       });
  //     }, 1000);
  //   }

  //   Start Timer Cleaner function
  function startTime() {
    if (timeRef.current) return; // Prevent multiple timers

    timeRef.current = setInterval(() => {
      setSecond((prevSecond) => {
        let newSecond = prevSecond + 1;
        let newMinute = minute;
        let newHour = hour;

        // When seconds reach 60
        if (newSecond === 60) {
          newSecond = 0;
          newMinute += 1;

          // When minutes reach 60
          if (newMinute === 60) {
            newMinute = 0;
            newHour += 1;
          }
        }

        // Update minute and hour states
        if (newMinute !== minute) setMinute(newMinute);
        if (newHour !== hour) setHour(newHour);

        return newSecond;
      });
    }, 1000);
  }

  function stopTime() {
    clearInterval(timeRef.current);
    timeRef.current = null;
  }

  function reset() {
    stopTime();
    setSecond(0);
    setMinute(0);
    setHour(0);
  }

  const format = (num) => num.toString().padStart(2, "0");
  return (
    <>
      <div className="time-box">
        <h3>
          Time : {format(hour)} : {format(minute)} : {format(second)}
        </h3>

        <button onClick={startTime}>Start</button>
        <button onClick={stopTime}>Stop</button>
        <button onClick={reset}>Reset</button>
      </div>
    </>
  );
}

export default TimerRef;
