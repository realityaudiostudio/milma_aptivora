import { type FormEvent, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { clearPasswordResetRequest, loadPasswordResetRequest } from "./authUtils";
import { loadUsers, saveUsers } from "../../data/users";
import "./Login.css";

const ResetPassword = () => {
  const navigate = useNavigate();
  const request = loadPasswordResetRequest();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (!request || Date.now() > request.expiresAt || !request.verified) {
      clearPasswordResetRequest();
      navigate("/forgot-password");
    }
  }, [navigate, request]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setInfo("");

    if (!password || !confirmPassword) {
      setError("Both password fields are required.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setProcessing(true);
    window.setTimeout(() => {
      const currentUsers = loadUsers();
      const updatedUsers = currentUsers.map((user) => {
        if (request && user.username === request.username && user.role === request.role) {
          return { ...user, password };
        }
        return user;
      });

      saveUsers(updatedUsers);
      clearPasswordResetRequest();
      setInfo("Password updated successfully. Redirecting to login...");
      setProcessing(false);
      window.setTimeout(() => navigate("/login"), 1100);
    }, 900);
  };

  return (
    <div className="login-page">
      <section className="login-page__panel login-page__panel--form">
        <div className="auth-card" role="form" aria-labelledby="reset-heading">
          <div className="auth-card__header">
            <span className="auth-card__eyebrow">Reset password</span>
            <h2 id="reset-heading">Create a new password</h2>
            <p className="auth-card__intro">
              Set a new password for your DairySoft account.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group form-group--password">
              <label htmlFor="password" className="form-label">New password</label>
              <input
                id="password"
                name="password"
                type="password"
                className="form-input"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                disabled={processing}
                placeholder="Enter new password"
              />
            </div>

            <div className="form-group form-group--password">
              <label htmlFor="confirmPassword" className="form-label">Confirm password</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                className="form-input"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                disabled={processing}
                placeholder="Confirm new password"
              />
            </div>

            {error && <div className="auth-error">{error}</div>}
            {info && <div className="auth-success">{info}</div>}

            <button type="submit" className="primary-button" disabled={processing}>
              {processing ? "Updating password…" : "Save new password"}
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
            <h1 className="brand-slab__title">Password reset</h1>
            <p className="brand-slab__subtitle">
              Finish the password flow and sign back into DairySoft.
            </p>
          </div>
          <div className="brand-slab__visuals">
            <div className="brand-slab__visual-card">
              <span className="visual-card__label">Security</span>
              <div className="visual-chart-placeholder" />
            </div>
            <div className="brand-slab__mini-card">
              <span className="mini-card__label">Account safety</span>
              <div className="mini-chart-placeholder" />
            </div>
          </div>
          <p className="brand-slab__description">
            Once reset, use your updated credentials to access your role-based dashboard.
          </p>
          <div className="brand-slab__footer">© TRCMPU / MILMA</div>
        </div>
      </section>
    </div>
  );
};

export default ResetPassword;
