import "./AccountSettings.css";

function AccountSettings() {
  return (
    <div className="account-screen">
      {/* Header */}
      <div className="account-header">Account Settings</div>

      {/* Profile Section */}
      <div className="profile-section">
        <div className="avatar-wrapper">
          <img
            src="https://i.pravatar.cc/100?img=32"
            alt="Profile"
            className="avatar"
          />
          <div className="edit-icon">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
              <circle cx="12" cy="13" r="4"></circle>
            </svg>
          </div>
        </div>

        <div className="profile-info">
          <h4 className="profile-name">Marry Doe</h4>
          <p className="profile-email">Marry@gmail.com</p>
        </div>
      </div>

      {/* Description */}
      <div className="profile-description">
        Lorem Ipsum Dolor Sit Amet, Consectetur Sadipscing Elitr, Sed Diam
        Nonumy Ermod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
        Erat, Sed Diam
      </div>
    </div>
  );
}

export default AccountSettings;
