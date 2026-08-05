import { type CSSProperties, useMemo } from "react";
import { Link } from "react-router-dom";
import { schemeRecords } from "../../data/dashboard";
import { COLORS } from "../../constants/theme";
import "./Dashboard.css";

const SchemesPage = () => {
  const session = typeof window !== "undefined" ? localStorage.getItem("dairysoftSession") : null;
  const user = session ? JSON.parse(session) : null;
  const currentRole = user?.role ?? "Field Supervisor";

  const roleSchemes = useMemo(
    () => schemeRecords.filter((scheme) => scheme.ownerRoles.includes(currentRole)),
    [currentRole],
  );

  return (
    <div
      className="dashboard-page"
      style={{
        "--sidebar-bg": COLORS.sidebar,
        "--sidebar-text": COLORS.textWhite,
        "--surface": COLORS.surface,
        "--surface-soft": COLORS.primaryLight,
        "--text": COLORS.textPrimary,
        "--muted": COLORS.textSecondary,
        "--border": COLORS.border,
        "--primary": COLORS.primary,
        "--accent": COLORS.accent,
        "--success": COLORS.success,
        "--warning": COLORS.warning,
        "--danger": COLORS.danger,
      } as CSSProperties}
    >
      <div className="detail-page-shell">
        <div className="detail-page-header">
          <div>
            <p className="dashboard-greeting">Detailed view</p>
            <h1 className="dashboard-user">Scheme portfolio for {currentRole}</h1>
          </div>
          <Link to="/dashboard" className="dashboard-inline-link">
            ← Back to dashboard
          </Link>
        </div>

        <div className="detail-list">
          {roleSchemes.map((scheme) => (
            <article key={scheme.id} className="dashboard-panel detail-card">
              <div className="detail-card__top">
                <div>
                  <p className="detail-card__eyebrow">{scheme.category}</p>
                  <h2 className="detail-card__title">{scheme.title}</h2>
                </div>
                <span className={`scheme-chip scheme-chip--${scheme.status.replace(/\s/g, "")}`}>{scheme.status}</span>
              </div>

              <div className="detail-card__grid">
                <div>
                  <span className="detail-card__label">Eligibility</span>
                  <p className="detail-card__text">{scheme.eligibility}</p>
                </div>
                <div>
                  <span className="detail-card__label">Amount</span>
                  <p className="detail-card__text">{scheme.amount}</p>
                </div>
                <div>
                  <span className="detail-card__label">Disbursed</span>
                  <p className="detail-card__text">{scheme.disbursed}</p>
                </div>
                <div>
                  <span className="detail-card__label">Target</span>
                  <p className="detail-card__text">{scheme.target}</p>
                </div>
              </div>

              <div className="progress-wrapper">
                <div className="progress-bar">
                  <div className="progress-bar__fill" style={{ width: `${scheme.progress}%` }} />
                </div>
                <span className="progress-text">{scheme.progress}%</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SchemesPage;
