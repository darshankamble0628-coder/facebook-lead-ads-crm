import "../styles/Login.css";

function Login() {
  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Facebook Lead ads CRM</h2>

        <input type="email" placeholder="Enter Email" />
        <input type="password" placeholder="Enter Password" />

        <button>Login</button>
      </div>
    </div>
  );
}

export default Login;