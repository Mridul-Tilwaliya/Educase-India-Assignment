import { useNavigate } from "react-router-dom";
import "./Landing.css";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-screen">
      {/* Steps */}
      <div className="steps">
        <div className="step step-1">1</div>
        <div className="step step-2">2</div>
        <div className="step step-3">3</div>
        <div className="step step-4">4</div>
        <div className="step step-5">5</div>
        <div className="step step-6">6</div>
      </div>

      {/* Bottom Content */}
      <div className="landing-content">
        <h2 className="landing-title">Welcome to PopX</h2>

        <p className="landing-subtitle">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        <button
          className="landing-btn primary"
          onClick={() => navigate("/create-account")}
        >
          Create Account
        </button>

        <button
          className="landing-btn secondary"
          onClick={() => navigate("/login")}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

export default Landing;
