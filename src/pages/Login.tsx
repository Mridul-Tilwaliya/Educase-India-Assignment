import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    // fake login success
    navigate("/account-settings");
  };

  return (
    <div className="login-screen">
      <h2 className="login-title">Signin to your <br /> PopX account</h2>
      <p className="login-subtitle">
        Lorem ipsum dolor sit amet, <br />
        consectetur adipiscing elit,
      </p>

      <form className="login-form" onSubmit={handleLogin}>
        <div style={{ position: 'relative' }}>
          <label className="login-label">Email Address</label>
          <input className="login-input" type="email" placeholder="Enter email address" />
        </div>

        <div style={{ position: 'relative' }}>
          <label className="login-label">Password</label>
          <input className="login-input" type="password" placeholder="Enter password" />
        </div>

        <button type="submit" className="login-btn active">
          Login
        </button>
      </form>
    </div>
  );
}
