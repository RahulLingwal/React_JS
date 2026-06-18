import React from "react";
import { NavLink, Link } from "react-router-dom";

function FooterElement({
  first,
  second,
  third,
  fourth,
  link1,
  link2,
  link3,
  link4,
}) {
  return (
    <>
      <div>
        <ul className="footer-list">
          <li>
            <NavLink
              to={link1}
              className={({ isActive }) =>
                isActive ? "footer-element-active" : "footer-element"
              }
            >
              {first}
            </NavLink>
          </li>
          <li>
            <NavLink
              to={link2}
              className={({ isActive }) =>
                isActive ? "footer-element-active" : "footer-element"
              }
            >
              {second}
            </NavLink>
          </li>
          <li>
            <NavLink
              to={link3}
              className={({ isActive }) =>
                isActive ? "footer-element-active" : "footer-element"
              }
            >
              {third}
            </NavLink>
          </li>
          <li>
            <NavLink
              to={link4}
              className={({ isActive }) =>
                isActive ? "footer-element-active" : "footer-element"
              }
            >
              {fourth}
            </NavLink>
          </li>
        </ul>
      </div>
    </>
  );
}

export default FooterElement;
