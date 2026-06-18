import { useState } from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Header from "./Components/Project_1/Header";
import Home from "./Components/Project_1/Home";
import Contact from "./Components/Project_1/Contact";
import About from "./Components/Project_1/About";
import Params from "./Components/Project_1/Params";
import Footer from "./Components/Project_1/Footer";
import Login from "./Components/Project_1/Login";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <>
          <Header />
          <Home />
          <Footer />
        </>
      ),
    },
    {
      path: "/contact",
      element: (
        <>
          <Header />
          <Contact />
          <Footer />
        </>
      ),
    },
    {
      path: "/about",
      element: (
        <>
          <Header />
          <About />
          <Footer />
        </>
      ),
    },
    {
      path: "/param/:userid",
      element: (
        <>
          <Header />
          <Params />
          <Footer />
        </>
      ),
    },
    {
      path: "/login",
      element: (
        <>
          <Header />
          <Login />
          <Footer />
        </>
      ),
    },
  ]);

  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  );
}

export default App;
