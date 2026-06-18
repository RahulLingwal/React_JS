import React from "react";
import Bmw_xm from "../../assets/Bmw_xm.webp";

function Home() {
  return (
    <>
      <main className="home">
        <section>
          <div className="img-container">
            <img src={Bmw_xm} alt="img" />
          </div>
          <div className="text-container">
            <p>
              The BMW XM is BMW M's first standalone model since the legendary
              M1. It is a high-performance luxury SUV that combines a powerful
              plug-in hybrid system with bold styling, premium comfort, and
              impressive straight-line speed. While it delivers exceptional
              performance, its weight and controversial design make it one of
              BMW's most debated vehicles.
            </p>
            <br />
            <br />
            <div>
              <h4>Design & Road Presence</h4>
              <p>
                The XM is impossible to ignore. Massive kidney grilles, split
                headlights, muscular bodywork, and gold accents give it a unique
                identity.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Home;
