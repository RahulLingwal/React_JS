import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ContextProvider from "./Context/ContextProvider";
import Login from "./Components/User/Login.jsx";
import Profile from "./Components/User/Profile.jsx";

createRoot(document.getElementById("root")).render(
  // <App />

  <ContextProvider>
    <h1 style={{ textAlign: "center", paddingTop: "1rem" }}>
      Implementing Concept of Context API
    </h1>
    <Login />
    <Profile />,
  </ContextProvider>,
);
