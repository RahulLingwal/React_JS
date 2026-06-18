import { useEffect, useState } from "react";
import { ThemeContextProvider } from "./Context/ThemeContext";
import Card from "./Components/Card";
import ThemeBtn from "./Components/ThemeBtn";

function App() {
  const [themeMode, setThemeMode] = useState("light");

  function darkTheme() {
    setThemeMode("dark");
  }

  function lightTheme() {
    setThemeMode("light");
  }

  //Actual change in theme
  useEffect(() => {
    let element = document.querySelector("html");
    element.classList.remove("light", "dark");
    element.classList.add(themeMode);
  }, [themeMode]);

  return (
    <ThemeContextProvider value={{ themeMode, darkTheme, lightTheme }}>
      <div className="flex flex-wrap min-h-screen items-center bg-white dark:bg-gray-900">
        <div className="w-full">
          <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
            <ThemeBtn />
          </div>

          <div className="w-full max-w-sm mx-auto">
            <Card />
          </div>
        </div>
      </div>
    </ThemeContextProvider>
  );
}

export default App;
