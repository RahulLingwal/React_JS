import React from "react";
import { useState, useEffect } from "react";
import { useLoaderData } from "react-router-dom";

function Contact() {
  // const [data, setData] = useState();

  // useEffect(() => {
  //   fetch("https://api.github.com/users/RahulLingwal")
  //     .then((response) => response.json())
  //     .then((data) => {
  //       console.log(data);
  //       setData(data);
  //     });
  // }, []);

  const data = useLoaderData();

  return (
    <>
      <main className="home">
        <section>
          <div className="img-container">
            <img src={data?.avatar_url} alt="img" />
          </div>
          <div className="text-container">
            <h1>User Name : {data?.name}</h1>
            <br />
            <h1>GitHub Followers : {data?.followers}</h1>
            <br />
            <h1>Email : {data?.email || "lingwalrahul2@gmail.com"}</h1>
          </div>
        </section>
      </main>
    </>
  );
}

export default Contact;

export const githubInfoLoader = async () => {
  const response = await fetch("https://api.github.com/users/RahulLingwal");
  return response.json();
};
