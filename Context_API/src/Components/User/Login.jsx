import React, { useContext, useState } from "react";
import "./User.css";
import UserContext from "../../Context/Context";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const { setUser } = useContext(UserContext);

  function handleSubmit(e) {
    e.preventDefault();
    setUser({ username, password });
  }

  return (
    <>
      <main className="login">
        <section className="login-section">
          <div className="login-container">
            <h3>Login to Account</h3>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Name"
                id="e-mail"
                required
                onChange={(e) => setUsername(e.target.value)}
                value={username}
              />

              <input
                type="password"
                placeholder="Create Password"
                id="pass"
                required
                onChange={(e) => setPassword(e.target.value)}
                value={password}
              />

              <input type="submit" value="Login" id="btn" />
            </form>
          </div>
        </section>
      </main>
    </>
  );
}

export default Login;
