import { type FormEvent, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loadUsers, roleOptions, saveUsers, type UserAccount } from "../../data/users";
import "./Login.css";

interface SignUpErrors {
  role?: string;
  username?: string;
  password?: string;
  confirmPassword?: string;
}

const SignUp = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [errors, setErrors] = useState<SignUpErrors>({});
  const [successMessage, setSuccessMessage] = useState("");

  const selectedRoleInfo = useMemo(
    () => roleOptions.find((role) => role.value === selectedRole),
    [selectedRole],
  );

  const validate = () => {
    const nextErrors: SignUpErrors = {};
    const currentUsers = loadUsers();

    if (!selectedRole) nextErrors.role = "Select a role.";
    if (!username.trim()) {
      nextErrors.username = "Username is required.";
    } else if (
      currentUsers.some((user) => user.username.toLowerCase() === username.trim().toLowerCase())
    ) {
      nextErrors.username = "This username is already taken.";
    }
    if (!password) nextErrors.password = "Password is required.";
    if (!confirmPassword) nextErrors.confirmPassword = "Confirm password is required.";
    if (password && confirmPassword && password !== confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    setProcessing(true);
    window.setTimeout(() => {
      const newUser: UserAccount = {
        username: username.trim(),
        password,
        role: selectedRole,
      };

      const currentUsers = loadUsers();
      const updatedUsers = [...currentUsers, newUser];
      saveUsers(updatedUsers);
      setSuccessMessage("Account created successfully. Please sign in.");
      setProcessing(false);
      window.setTimeout(() => navigate("/login"), 1000);
    }, 900);
  };

  return (
    <div className="login-page">
      <section className="login-page__panel login-page__panel--form">
        <div className="auth-card" role="form" aria-labelledby="signup-heading">
          <div className="auth-card__header">
            <span className="auth-card__eyebrow">Create account</span>
            <h2 id="signup-heading">Register for DairySoft</h2>
            <p className="auth-card__intro">
              Use your MILMA credentials to create access for the DairySoft portal.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="role" className="form-label">Role</label>
              <select
                id="role"
                name="role"
                className={`form-select ${errors.role ? "form-select--error" : ""}`}
                value={selectedRole}
                onChange={(event) => setSelectedRole(event.target.value)}
                disabled={processing}
              >
                <option value="">Select your role</option>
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
                <p className="role-summary__label">{selectedRoleInfo.label} role</p>
                <p className="role-summary__text">{selectedRoleInfo.description}</p>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="username" className="form-label">Username</label>
              <input
                id="username"
                name="username"
                type="text"
                className={`form-input ${errors.username ? "form-input--error" : ""}`}
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                disabled={processing}
                placeholder="Choose a username"
              />
              {errors.username && <p className="field-error">{errors.username}</p>}
            </div>

            <div className="form-group form-group--password">
              <label htmlFor="password" className="form-label">Password</label>
              <div className="password-control">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  className={`form-input ${errors.password ? "form-input--error" : ""}`}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  disabled={processing}
                  placeholder="Enter a strong password"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((state) => !state)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              {errors.password && <p className="field-error">{errors.password}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                className={`form-input ${errors.confirmPassword ? "form-input--error" : ""}`}
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                disabled={processing}
                placeholder="Confirm your password"
              />
              {errors.confirmPassword && <p className="field-error">{errors.confirmPassword}</p>}
            </div>

            {successMessage && <div className="auth-success">{successMessage}</div>}

            <button type="submit" className="primary-button" disabled={processing}>
              {processing ? "Creating account…" : "Create Account"}
            </button>

            <div className="auth-card__footer">
              Already have an account? <Link to="/login">Sign in</Link>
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
            <h1 className="brand-slab__title">DairySoft</h1>
            <p className="brand-slab__subtitle">
              Farmer Financial Assistance & Scheme Management Portal
            </p>
          </div>
          <div className="brand-slab__visuals">
            <div className="brand-slab__visual-card">
              <span className="visual-card__label">New Account</span>
              <div className="visual-chart-placeholder" />
            </div>
            <div className="brand-slab__mini-card">
              <span className="mini-card__label">Onboarding</span>
              <div className="mini-chart-placeholder" />
            </div>
          </div>
          <p className="brand-slab__description">
            Register a new account to start managing applications, approvals and assistance for dairy staff.
          </p>
          <div className="brand-slab__footer">© TRCMPU / MILMA</div>
        </div>
      </section>
    </div>
  );
};

export default SignUp;
