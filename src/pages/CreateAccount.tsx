import { useNavigate } from "react-router-dom";
import "./CreateAccount.css";

export default function CreateAccount() {
  const navigate = useNavigate();

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real app, validation and API call would go here
    navigate("/account-settings");
  };

  return (
    <div className="create-screen">
      <div className="title">
        Create your <br /> PopX account
      </div>

      <form className="form" onSubmit={handleCreate}>
        <div>
          <label className="label">Full Name<span style={{ color: "red" }}>*</span></label>
          <input className="input" type="text" placeholder="Marry Doe" required />
        </div>

        <div>
          <label className="label">Phone number<span style={{ color: "red" }}>*</span></label>
          <input className="input" type="text" placeholder="Marry Doe" required />
        </div>

        <div>
          <label className="label">Email address<span style={{ color: "red" }}>*</span></label>
          <input className="input" type="email" placeholder="Marry Doe" required />
        </div>

        <div>
          <label className="label">Password<span style={{ color: "red" }}>*</span></label>
          <input className="input" type="password" placeholder="Marry Doe" required />
        </div>

        <div>
          <label className="label">Company name</label>
          <input className="input" type="text" placeholder="Marry Doe" />
        </div>

        <div>
          <label className="label">Are you an Agency?<span style={{ color: "red" }}>*</span></label>
          <div className="radio-group">
            <label className="radio">
              <input type="radio" name="agency" value="yes" defaultChecked /> Yes
            </label>
            <label className="radio">
              <input type="radio" name="agency" value="no" /> No
            </label>
          </div>
        </div>

        <button className="btn" type="submit">Create Account</button>
      </form>
    </div>
  );
}
