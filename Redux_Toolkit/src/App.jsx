import AddTodo from "./components/AddTodo";
import Todos from "./components/Todos";

function App() {
  return (
    <>
      <div className="w-[60vw] p-16">
        <h1 className="text-2xl font-extrabold text-center text-emerald-300">
          Learn about Redux toolkit
        </h1>
        <AddTodo />
        <Todos />
      </div>
    </>
  );
}

export default App;
