function Login() {
  return (
    <>
      <section>
        <div className="container">
          <h2>Welcome to React Learning</h2>
          <h3>Login to Account</h3>

          <form>
            <label htmlFor="e-mail"></label>
            <input type="email" placeholder="E-mail" id="e-mail" required />
            <label htmlFor="pass"></label>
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
    </>
  );
}

export default Login;
