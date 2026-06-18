import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  function addValue() {
    setCount(count + 1);
  }

  function remove() {
    if (count) setCount(count - 1);
  }

  function reset() {
    setCount(0);
  }

  return (
    <>
      <div
        className="flex flex-col justify-center items-center gap-8 border-2 w-200 h-100 
      bg-emerald-900 border-amber-950"
      >
        <h1 className="text-3xl">Count : {count} </h1>

        <button
          onClick={addValue}
          className="rounded border border-slate-400 bg-slate-100 px-4 py-2 
          text-slate-900 shadow-sm hover:bg-slate-200"
        >
          Increase
        </button>
        <button
          onClick={remove}
          className="rounded border border-slate-400 bg-slate-100 px-3.5 py-2 
          text-slate-900 shadow-sm hover:bg-slate-200"
        >
          Decrease
        </button>
        <button
          onClick={reset}
          className="rounded border border-slate-400 bg-slate-100 px-4 py-2 
          text-slate-900 shadow-sm hover:bg-slate-200"
        >
          Reset
        </button>
      </div>
    </>
  );
}

export default App;
