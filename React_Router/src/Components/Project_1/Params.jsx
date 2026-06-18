import React from "react";
import about_us from "../../assets/about_us.jpg";
import { useParams } from "react-router-dom";

function Params() {
  const { userid } = useParams();
  return (
    <>
      <main className="home">
        <section>
          <div className="img-container">
            <img src={about_us} alt="img" />
          </div>
          <div className="text-container">
            <h1>Params : {userid}</h1>
          </div>
        </section>
      </main>
    </>
  );
}

export default Params;
