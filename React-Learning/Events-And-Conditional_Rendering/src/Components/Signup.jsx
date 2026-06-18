import React from "react";

function Signup({ login }) {
  return (
    <>
      <section>
        <div className="container">
          <h2>Welcome to React Learning</h2>
          <h3>Create Account</h3>

          <form>
            <label htmlFor="name"></label>
            <input type="text" placeholder="Name" id="name" required />
            <label htmlFor="e-mail"></label>
            <input type="email" placeholder="E-mail" id="e-mail" required />
            <label htmlFor="pass"></label>
            <input
              type="password"
              placeholder="Create Password"
              id="pass"
              required
            />
            <label htmlFor="confirm"></label>
            <input
              type="password"
              placeholder="Confirm Password"
              id="confirm"
              required
            />
            <input
              type="submit"
              value="Register"
              id="btn"
              onClick={() => login(true)}
            />
          </form>
        </div>
      </section>
    </>
  );
}

export default Signup;
