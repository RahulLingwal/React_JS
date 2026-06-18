import React from "react";
import about_us from "../../assets/about_us.jpg";

function About() {
  return (
    <>
      <main className="home">
        <section>
          <div className="img-container">
            <img src={about_us} alt="img" />
          </div>
          <div className="text-container">
            <h2>About Us</h2>
            <br />
            <p>
              Welcome to our automotive world, where passion for cars meets
              expertise and innovation. We are dedicated to providing car
              enthusiasts, buyers, and automotive professionals with reliable
              information, honest reviews, and the latest industry insights.
            </p>
            <br />
            <p>
              Our mission is to help people make informed decisions by
              delivering comprehensive vehicle reviews, performance analysis,
              buying guides, and automotive news. Whether you're searching for
              your dream sports car, comparing luxury SUVs, or exploring the
              latest advancements in automotive technology, we're here to guide
              you every step of the way.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

export default About;
