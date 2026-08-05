import { type FormEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { clearPasswordResetRequest, loadPasswordResetRequest, updatePasswordResetRequest } from "./authUtils";
import "./Login.css";

const OTP = () => {
  const navigate = useNavigate();
  const request = loadPasswordResetRequest();
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (!request) {
      navigate("/forgot-password");
    } else if (Date.now() > request.expiresAt) {
      clearPasswordResetRequest();
      navigate("/forgot-password");
    }
  }, [navigate, request]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!request) {
      setError("Please start the password recovery flow again.");
      return;
    }

    if (!otp.trim()) {
      setError("Enter the verification code.");
      return;
    }

    setProcessing(true);
    window.setTimeout(() => {
      if (otp.trim() !== request.otp) {
        setError("Invalid verification code.");
        setProcessing(false);
        return;
      }

      updatePasswordResetRequest({ verified: true });
      setProcessing(false);
      navigate("/reset-password");
    }, 700);
  };

  return (
    <div className="login-page">
      <section className="login-page__panel login-page__panel--form">
        <div className="auth-card" role="form" aria-labelledby="otp-heading">
          <div className="auth-card__header">
            <span className="auth-card__eyebrow">OTP verification</span>
            <h2 id="otp-heading">Enter your verification code</h2>
            <p className="auth-card__intro">
              Use the code that was generated for your account.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="otp" className="form-label">Verification code</label>
              <input
                id="otp"
                name="otp"
                type="text"
                className="form-input"
                value={otp}
                onChange={(event) => setOtp(event.target.value)}
                disabled={processing}
                placeholder="0000"
                maxLength={6}
              />
            </div>

            {error && <div className="auth-error">{error}</div>}

            <button type="submit" className="primary-button" disabled={processing}>
              {processing ? "Verifying…" : "Verify OTP"}
            </button>

            <div className="auth-card__footer">
              <Link to="/forgot-password">Restart recovery</Link>
            </div>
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
            <h1 className="brand-slab__title">Secure OTP</h1>
            <p className="brand-slab__subtitle">Confirm your identity before resetting your password.</p>
          </div>
          <div className="brand-slab__visuals">
            <div className="brand-slab__visual-card">
              <span className="visual-card__label">Verification</span>
              <div className="visual-chart-placeholder" />
            </div>
            <div className="brand-slab__mini-card">
              <span className="mini-card__label">Timed code</span>
              <div className="mini-chart-placeholder" />
            </div>
          </div>
          <p className="brand-slab__description">
            The code expires after a few minutes. If it does, restart the recovery flow.
          </p>
          <div className="brand-slab__footer">© TRCMPU / MILMA</div>
        </div>
      </section>
    </div>
  );
};

export default OTP;
