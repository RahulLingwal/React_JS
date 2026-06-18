import { useState } from "react";
import "./App.css";
import Login from "./Components/Login";
import Signup from "./Components/Signup";

function App() {
  const [islogin, setLoginIn] = useState(false);

  return (
    <>{islogin ? <Login></Login> : <Signup login={setLoginIn}></Signup>}</>
  );
}

export default App;
