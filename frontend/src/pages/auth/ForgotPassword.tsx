import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loadUsers, roleOptions } from "../../data/users";
import { generateOtp, savePasswordResetRequest } from "./authUtils";
import "./Login.css";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [processing, setProcessing] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setInfo("");

    if (!username.trim() || !role) {
      setError("Both username and role are required.");
      return;
    }

    const currentUsers = loadUsers();
    const user = currentUsers.find(
      (item) =>
        item.username.toLowerCase() === username.trim().toLowerCase() && item.role === role,
    );

    if (!user) {
      setError("No account found matching this username and role.");
      return;
    }

    setProcessing(true);
    const otp = generateOtp();

    savePasswordResetRequest({
      username: user.username,
      role: user.role,
      otp,
      expiresAt: Date.now() + 1000 * 60 * 10,
      verified: false,
    });

    window.setTimeout(() => {
      setProcessing(false);
      setInfo(`OTP created successfully. Your code is ${otp}.`);
      navigate("/otp");
    }, 900);
  };

  return (
    <div className="login-page">
      <section className="login-page__panel login-page__panel--form">
        <div className="auth-card" role="form" aria-labelledby="forgot-heading">
          <div className="auth-card__header">
            <span className="auth-card__eyebrow">Password recovery</span>
            <h2 id="forgot-heading">Forgot your password?</h2>
            <p className="auth-card__intro">
              Provide your credentials and selected role to receive a reset code.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="username" className="form-label">Username</label>
              <input
                id="username"
                name="username"
                type="text"
                className="form-input"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                disabled={processing}
                placeholder="Enter your username"
              />
            </div>

            <div className="form-group">
              <label htmlFor="role" className="form-label">Role</label>
              <select
                id="role"
                name="role"
                className="form-select"
                value={role}
                onChange={(event) => setRole(event.target.value)}
                disabled={processing}
              >
                <option value="">Select your role</option>
                {roleOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {error && <div className="auth-error">{error}</div>}
            {info && <div className="auth-success">{info}</div>}

            <button type="submit" className="primary-button" disabled={processing}>
              {processing ? "Generating OTP…" : "Send OTP"}
            </button>
          </form>
        </div>
      </section>

      <section className="login-page__panel login-page__panel--brand">
        <div className="brand-slab">
          <div className="brand-slab__top">
            <div className="brand-slab__logo">MILMA LOGO</div>
            <div className="brand-slab__badge">MILMA</div>
          </div>
          <div className="brand-slab__hero">
            <h1 className="brand-slab__title">Password help</h1>
            <p className="brand-slab__subtitle">Recover your account securely with a verification code.</p>
          </div>
          <div className="brand-slab__visuals">
            <div className="brand-slab__visual-card">
              <span className="visual-card__label">OTP verification</span>
              <div className="visual-chart-placeholder" />
            </div>
            <div className="brand-slab__mini-card">
              <span className="mini-card__label">Secure reset</span>
              <div className="mini-chart-placeholder" />
            </div>
          </div>
          <p className="brand-slab__description">
            We will generate a temporary code that allows you to reset the password for your role.
          </p>
          <div className="brand-slab__footer">© TRCMPU / MILMA</div>
        </div>
      </section>
    </div>
  );
};

export default ForgotPassword;
