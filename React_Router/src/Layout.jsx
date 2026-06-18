import React from "react";
import Header from "./Components/Project_1/Header";
import Footer from "./Components/Project_1/Footer";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

export default Layout;
