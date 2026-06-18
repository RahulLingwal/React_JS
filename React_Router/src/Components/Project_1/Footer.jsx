import React from "react";
import FooterElement from "./FooterElement";
import insta from "../../assets/insta.svg";
import x from "../../assets/x.svg";
import facebook from "../../assets/facebook.svg";
import youtube from "../../assets/youtube.svg";

function Footer() {
  return (
    <>
      <footer>
        <section>
          <FooterElement
            first="Home"
            second="About"
            third="Contact"
            fourth="Params"
            link1="/"
            link2="/about"
            link3="/contact"
            link4="/param/12345"
          />
          <FooterElement
            first="Help"
            second="FAQ"
            third="Accessiblity"
            fourth="Blog"
            link1="/empty"
            link2="/empty"
            link3="/empty"
            link4="/empty"
          />
          <FooterElement
            first="Account"
            second="Privacy"
            third="Carrers"
            fourth="Terms & condition"
            link1="/empty"
            link2="/empty"
            link3="/empty"
            link4="/empty"
          />
          <div className="media-cont">
            <div>
              <input type="email" placeholder="E-mail" />
              <button>Subscribe</button>
            </div>
            <div className="social-media">
              <ul>
                <li>
                  <img src={insta} alt="img" />
                </li>
                <li>
                  <img src={x} alt="img" />
                </li>
                <li>
                  <img src={facebook} alt="img" />
                </li>
                <li>
                  <img src={youtube} alt="img" />
                </li>
              </ul>
            </div>
          </div>
        </section>
      </footer>
    </>
  );
}

export default Footer;
