import { type FormEvent, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loadUsers, roleOptions, setStoredSession } from "../../data/users";
import "./Login.css";

interface FieldErrors {
  role?: string;
  username?: string;
  password?: string;
}

const Login = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [authError, setAuthError] = useState("");

  const selectedRoleInfo = useMemo(
    () => roleOptions.find((role) => role.value === selectedRole),
    [selectedRole],
  );

  const validate = () => {
    const nextErrors: FieldErrors = {};

    if (!selectedRole) {
      nextErrors.role = "Please select your role.";
    }
    if (!username.trim()) {
      nextErrors.username = "Username is required.";
    }
    if (!password) {
      nextErrors.password = "Password is required.";
    }

    setErrors(nextErrors);
    setAuthError("");

    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    setProcessing(true);
    setAuthError("");

    window.setTimeout(() => {
      const currentUsers = loadUsers();
      const user = currentUsers.find(
        (item) =>
          item.role === selectedRole &&
          item.username.toLowerCase() === username.trim().toLowerCase() &&
          item.password === password,
      );

      if (!user) {
        setAuthError("Invalid credentials or role mismatch. Please verify your details.");
        setProcessing(false);
        return;
      }

      const session = {
        isAuthenticated: true,
        username: user.username,
        role: user.role,
        loginTime: new Date().toISOString(),
      };

      setStoredSession(session);
      localStorage.setItem("dairysoftRememberMe", rememberMe ? "true" : "false");

      navigate("/dashboard");
    }, 1200);
  };

  return (
    <div className="login-page">
      {/* LEFT PANEL: Clean Enterprise Form */}
      <section className="login-page__panel login-page__panel--form">
        <div className="auth-container" role="form" aria-labelledby="login-heading">
          <div className="auth-header">
            <span className="auth-eyebrow">Enterprise Access</span>
            <h2 id="login-heading">Sign in to your account</h2>
            <p className="auth-intro">
              Enter your credentials to securely access the TRCMPU portal.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="auth-form">
            <div className="form-group">
              <label htmlFor="role" className="form-label">
                Role
              </label>
              <select
                id="role"
                name="role"
                className={`form-select ${errors.role ? "form-select--error" : ""}`}
                value={selectedRole}
                onChange={(event) => setSelectedRole(event.target.value)}
                disabled={processing}
              >
                <option value="">Select your assigned role</option>
                {roleOptions.map((role) => (
                  <option key={role.value} value={role.value}>
                    {role.label}
                  </option>
                ))}
              </select>
              {errors.role && <p className="field-error">{errors.role}</p>}
            </div>

            {selectedRoleInfo && (
              <div className="role-summary" aria-live="polite">
                <div className="role-summary__icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                </div>
                <div>
                  <p className="role-summary__label">{selectedRoleInfo.label} Access</p>
                  <p className="role-summary__text">{selectedRoleInfo.description}</p>
                </div>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="username" className="form-label">
                Email or User ID
              </label>
              <input
                id="username"
                name="username"
                type="text"
                className={`form-input ${errors.username ? "form-input--error" : ""}`}
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                disabled={processing}
                autoComplete="username"
                placeholder="Enter your email or user ID"
              />
              {errors.username && <p className="field-error">{errors.username}</p>}
            </div>

            <div className="form-group form-group--password">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <div className="password-control">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  className={`form-input ${errors.password ? "form-input--error" : ""}`}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  disabled={processing}
                  autoComplete="current-password"
                  placeholder="Enter your secure password"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((state) => !state)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22"/></svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  )}
                </button>
              </div>
              {errors.password && <p className="field-error">{errors.password}</p>}
            </div>

            <div className="form-row">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                  disabled={processing}
                />
                <span>Keep me signed in</span>
              </label>
              <Link to="/forgot-password" className="forgot-link">
                Forgot password?
              </Link>
            </div>

            {authError && <div className="auth-error" role="alert">{authError}</div>}

            <button type="submit" className="primary-button" disabled={processing}>
              {processing ? (
                <span className="button-loading">Authenticating...</span>
              ) : (
                "Secure Sign In"
              )}
            </button>

            <div className="auth-footer">
              Don’t have an account? <Link to="/signup">Sign up</Link>
            </div>
          </form>
        </div>
      </section>

      {/* RIGHT PANEL: Full-Bleed ERP Dashboard Aesthetic */}
      <section className="login-page__panel login-page__panel--brand">
        <div className="brand-content">
          
          <div className="brand-header">
            <div className="brand-logo">
              <div className="logo-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2.5a5.5 5.5 0 0 1 5.5 5.5v2a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-2a5.5 5.5 0 0 1 5.5-5.5z"/>
                  <path d="M12 12v9"/>
                  <path d="M12 21a3 3 0 0 1-3-3v-2"/>
                  <path d="M12 21a3 3 0 0 0 3-3v-2"/>
                  <path d="M7 14.5a3.5 3.5 0 1 0 0-7"/>
                  <path d="M17 14.5a3.5 3.5 0 1 1 0-7"/>
                </svg>
              </div>
              <span>MILMA</span>
            </div>
            <div className="brand-badge">ERP Portal v1.0.0</div>
          </div>

          <div className="brand-hero">
            <h1 className="brand-title">DairySoft</h1>
            <p className="brand-subtitle">
              Farmer Financial Assistance & Scheme Management
            </p>
          </div>

          <div className="brand-dashboard-widgets">
            {/* Professional Data Widget */}
            <div className="erp-widget erp-widget--primary">
              <div className="erp-widget__header">
                <span className="erp-widget__title">Daily Milk Procurement</span>
                <span className="status-indicator">
                  <span className="status-dot"></span> Live
                </span>
              </div>
              <div className="erp-widget__chart">
                <div className="chart-bar" style={{ height: '40%' }}></div>
                <div className="chart-bar" style={{ height: '55%' }}></div>
                <div className="chart-bar" style={{ height: '35%' }}></div>
                <div className="chart-bar" style={{ height: '70%' }}></div>
                <div className="chart-bar" style={{ height: '60%' }}></div>
                <div className="chart-bar chart-bar--accent" style={{ height: '90%' }}></div>
              </div>
            </div>

            {/* Professional Stats Widget */}
            <div className="erp-widget erp-widget--secondary">
              <span className="erp-widget__title">Active Schemes</span>
              <div className="erp-widget__value">1,248</div>
              <div className="erp-widget__subtext">Farmers Benefited Today</div>
              
              <div className="erp-widget__trend">
                <svg width="100%" height="30" viewBox="0 0 100 30" preserveAspectRatio="none">
                  <path d="M0,25 C20,25 30,10 50,15 C70,20 80,5 100,2 L100,30 L0,30 Z" fill="rgba(244, 178, 54, 0.15)"/>
                  <path d="M0,25 C20,25 30,10 50,15 C70,20 80,5 100,2" fill="none" stroke="#F4B236" strokeWidth="2"/>
                </svg>
              </div>
            </div>
          </div>

          <div className="brand-footer">
            <p className="brand-org">Thiruvananthapuram Regional Co-operative Milk Producers' Union Ltd (TRCMPU)</p>
            <p className="brand-copyright">© 2026 MILMA - Kerala Co-operative Milk Marketing Federation</p>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Login;