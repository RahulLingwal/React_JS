function Login() {
  return (
    <>
      <main className="login">
        <section className="login-section">
          <div className="container">
            <h2 className="login-head">Welcome to React Learning</h2>
            <h3>Login to Account</h3>

            <form>
              <input type="email" placeholder="E-mail" id="e-mail" required />

              <input
                type="password"
                placeholder="Create Password"
                id="pass"
                required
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
