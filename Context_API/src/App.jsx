import { createContext, useState } from "react";
import ChildA from "./Components/Child/ChildA";

const DataContext = createContext();
const ThemeContext = createContext("light");

function App() {
  const [data, setData] = useState({ name: "Rahul" });
  const [theme, setTheme] = useState();

  return (
    <>
      <DataContext.Provider value={data}>
        <ThemeContext.Provider value={{ theme, setTheme }}>
          <section className="app-section">
            <div
              className="container"
              style={{
                backgroundColor: theme === "light" ? "beige" : "chocolate",
              }}
            >
              <h1>App Component</h1>
            </div>

            <ChildA />
          </section>
        </ThemeContext.Provider>
      </DataContext.Provider>
    </>
  );
}

export default App;
export { DataContext, ThemeContext };
