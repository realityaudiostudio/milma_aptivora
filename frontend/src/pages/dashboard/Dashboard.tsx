import { type CSSProperties, useMemo } from "react";
import { Link } from "react-router-dom";
import { schemeRecords, financeMetrics, rolePanels, summaryWidgets } from "../../data/dashboard";
import { COLORS } from "../../constants/theme";
import "./Dashboard.css";

const Dashboard = () => {
  const session = typeof window !== "undefined" ? localStorage.getItem("dairysoftSession") : null;
  const user = session ? JSON.parse(session) : null;
  const currentRole = user?.role ?? "Field Supervisor";

  const roleContext = useMemo(
    () => rolePanels.find((panel) => panel.role === currentRole) ?? rolePanels[1],
    [currentRole],
  );

  const roleSchemes = useMemo(
    () => schemeRecords.filter((scheme) => scheme.ownerRoles.includes(currentRole)),
    [currentRole],
  );

  const highlightedSchemes = useMemo(() => roleSchemes.slice(0, 3), [roleSchemes]);
  const urgentSchemes = useMemo(
    () => roleSchemes.filter((scheme) => scheme.priority === "High" || scheme.progress < 35).slice(0, 2),
    [roleSchemes],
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
      <div className="dashboard-shell">
        <aside className="dashboard-sidebar">
          <div className="sidebar-brand">
            <div className="sidebar-brand-icon">M</div>
            <span>MILMA</span>
          </div>
          
          <nav className="sidebar-nav" aria-label="Primary navigation">
            <button className="sidebar-nav__item sidebar-nav__item--active" type="button" title="Dashboard">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>
              <span>Dashboard</span>
            </button>
            <Link className="sidebar-nav__item" to="/scheme-management" title="Schemes">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
              <span>Schemes</span>
            </Link>
            <button className="sidebar-nav__item" type="button" title="Finance">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
              <span>Finance</span>
            </button>
            <button className="sidebar-nav__item" type="button" title="Recovery">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>
              <span>Recovery</span>
            </button>
            <button className="sidebar-nav__item" type="button" title="Grievance">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              <span>Grievance</span>
            </button>
          </nav>

          <div className="sidebar-support">
            <span className="sidebar-support__label">Support</span>
            <button className="sidebar-support__item" type="button" title="Helps">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
              <span>Helps</span>
            </button>
            <button className="sidebar-support__item" type="button" title="Settings">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
              <span>Settings</span>
            </button>
          </div>
        </aside>

        <main className="dashboard-main">
          <header className="dashboard-topbar">
            <div className="dashboard-greeting-wrapper">
              <p className="dashboard-greeting">Greetings! 👋</p>
              <h1 className="dashboard-user">Start your day with {user?.username ?? "Team Member"}</h1>
            </div>
            
            <div className="dashboard-search-bar">
              <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" placeholder="Search across portal..." aria-label="Search" />
            </div>
            
            <button type="button" className="dashboard-account-button">
              <div className="account-avatar">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </div>
              <span className="account-label">My account</span>
              <svg className="account-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
          </header>

          <section className="dashboard-top-grid">
            <div className="dashboard-summary-cards">
              {summaryWidgets.map((widget) => (
                <article key={widget.title} className="dashboard-summary-card" style={{ borderTopColor: widget.color }}>
                  <span className="dashboard-summary-card__label">{widget.title}</span>
                  <p className="dashboard-summary-card__value">{widget.value}</p>
                  <p className="dashboard-summary-card__detail">{widget.detail}</p>
                </article>
              ))}
            </div>

            <div className="dashboard-panel dashboard-spotlight-card">
              <div className="dashboard-panel__heading">
                <span className="dashboard-panel__eyebrow">Today's focus</span>
                <h3 className="dashboard-panel__title">What needs attention</h3>
              </div>
              <div className="spotlight-list">
                <div className="spotlight-item">
                  <span className="spotlight-label">Primary action</span>
                  <strong>{roleContext.actions[0]?.label ?? "Review pending items"}</strong>
                </div>
                <div className="spotlight-item">
                  <span className="spotlight-label">In progress</span>
                  <strong>{roleSchemes.filter((scheme) => scheme.status === "Active" || scheme.status === "Approved").length} active schemes</strong>
                </div>
                <div className="spotlight-item">
                  <span className="spotlight-label">Priority review</span>
                  <strong>{urgentSchemes.length} items need follow-up</strong>
                </div>
              </div>
              <Link to="/schemes" className="dashboard-inline-link">Open detailed view</Link>
            </div>
          </section>

          <section className="dashboard-content-grid">
            <div className="dashboard-body-left">
              <div className="dashboard-panel dashboard-role-panel">
                <div className="dashboard-panel__heading">
                  <span className="dashboard-panel__eyebrow">Role overview</span>
                  <h2 className="dashboard-panel__title--large">{currentRole}</h2>
                </div>
                <p className="dashboard-panel__text">{roleContext.description}</p>
                <div className="dashboard-role-actions">
                  {roleContext.actions.slice(0, 2).map((action) => (
                    <button key={action.label} type="button" className="action-card">
                      <div className="action-card__content">
                        <strong>{action.label}</strong>
                        <span>{action.detail}</span>
                      </div>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                    </button>
                  ))}
                </div>
                <p className="dashboard-panel__footnote">Detailed follow-ups are kept in the deeper scheme and finance views.</p>
              </div>

              <div className="dashboard-panel dashboard-portfolio-panel">
                <div className="dashboard-panel__heading dashboard-panel__heading--inline">
                  <h3 className="dashboard-panel__title">Your scheme portfolio</h3>
                  <Link to="/schemes" className="dashboard-inline-link">View all</Link>
                </div>
                <div className="scheme-mini-list">
                  {highlightedSchemes.map((scheme) => (
                    <article key={scheme.id} className="scheme-mini-card">
                      <div className="scheme-mini-card__content">
                        <strong>{scheme.title}</strong>
                        <span>{scheme.category}</span>
                      </div>
                      <div className="scheme-mini-card__meta">
                        <span className={`scheme-chip scheme-chip--${scheme.status.replace(/\s/g, "")}`}>{scheme.status}</span>
                        <span className="scheme-mini-progress">{scheme.progress}%</span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <aside className="dashboard-body-right">
              <div className="dashboard-panel dashboard-statistics-panel">
                <div className="dashboard-statistics-header">
                  <span className="dashboard-panel__eyebrow">Key numbers</span>
                  <span className="dashboard-statistic-tag">This week</span>
                </div>
                <div className="mini-metric-list">
                  <div className="mini-metric-card">
                    <span>Total finance</span>
                    <strong>₹ 14,810.0</strong>
                  </div>
                  {financeMetrics.slice(0, 2).map((metric) => (
                    <div key={metric.label} className="mini-metric-card">
                      <span>{metric.label}</span>
                      <strong>{metric.value}</strong>
                    </div>
                  ))}
                </div>
              </div>

              <div className="dashboard-panel dashboard-activity-panel">
                <h3 className="dashboard-panel__title">Priority updates</h3>
                <div className="activity-list">
                  {roleSchemes.slice(0, 3).map((scheme) => (
                    <div key={scheme.id} className="activity-item">
                      <div className="activity-details">
                        <strong>{scheme.title}</strong>
                        <p>{scheme.category}</p>
                      </div>
                      <div className="activity-meta">
                        <span className={`activity-status activity-status--${scheme.progress > 60 ? "success" : scheme.progress > 25 ? "pending" : "failed"}`}>
                          {scheme.progress}%
                        </span>
                        <strong className="activity-amount">{scheme.priority}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;