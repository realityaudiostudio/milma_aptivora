import { type ChangeEvent, type CSSProperties, type FormEvent, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { COLORS } from "../../constants/theme";
import { getStoredSession } from "../../data/users";
import "./SchemeManagement.css";

type SchemeStatus = "Draft" | "Active" | "In Review" | "Approved" | "Closed";
type ApplicationStatus = "Submitted" | "Under Review" | "Approved" | "Rejected";
type EligibilityStatus = "Eligible" | "In Review" | "Not Eligible";

interface SchemeCriteria {
  minMilkProcurement: number;
  minYearsOfFarming: number;
  minArea: number;
  requiresVerification: boolean;
}

interface SchemeApplication {
  id: string;
  schemeId: string;
  applicantName: string;
  submittedAt: string;
  status: ApplicationStatus;
  notes: string;
}

interface SchemeRecord {
  id: string;
  title: string;
  category: string;
  description: string;
  budget: string;
  targetGroup: string;
  priority: "High" | "Medium" | "Low";
  status: SchemeStatus;
  criteria: SchemeCriteria;
  eligibilityCriteria: string;
  applicationFormFields: string[];
  applications: SchemeApplication[];
}

interface ActivityLog {
  id: string;
  title: string;
  detail: string;
  time: string;
}

interface FarmerProfile {
  name: string;
  milkProcurement: number;
  yearsOfFarming: number;
  landArea: number;
  loanBalance: number;
  verificationStatus: string;
  village: string;
}

interface SchemeFormState {
  title: string;
  category: string;
  description: string;
  budget: string;
  targetGroup: string;
  priority: "High" | "Medium" | "Low";
  eligibilityCriteria: string;
  applicationFormFields: string;
  minMilkProcurement: string;
  minYearsOfFarming: string;
  minArea: string;
  requiresVerification: boolean;
}

const seedSchemes: SchemeRecord[] = [
  {
    id: "SCH-1001",
    title: "Dairy Equipment Support",
    category: "Equipment Disbursement",
    description: "Supports cattle-care and chilling infrastructure upgrades for milk producers.",
    budget: "₹ 25.0 Cr",
    targetGroup: "Smallholder dairy families",
    priority: "High",
    status: "Active",
    criteria: { minMilkProcurement: 2500, minYearsOfFarming: 3, minArea: 2, requiresVerification: true },
    eligibilityCriteria: "Verified procurement history, active milk collection membership, and a minimum 3 years of farming practice.",
    applicationFormFields: ["Milk procurement certificate", "Land / dairy ownership proof", "Recent bank passbook"],
    applications: [
      { id: "APP-001", schemeId: "SCH-1001", applicantName: "Asha Nair", submittedAt: "2 hrs ago", status: "Under Review", notes: "Field verification pending" },
    ],
  },
  {
    id: "SCH-1002",
    title: "Milk Productivity Grant",
    category: "Financial Assistance",
    description: "Provides grant support to farmers improving productivity with better fodder and feed practices.",
    budget: "₹ 16.2 Cr",
    targetGroup: "High-performing milk suppliers",
    priority: "High",
    status: "In Review",
    criteria: { minMilkProcurement: 3500, minYearsOfFarming: 5, minArea: 3, requiresVerification: true },
    eligibilityCriteria: "Applicants should have consistent milk volume and annual crop or fodder intake records.",
    applicationFormFields: ["Milk yield report", "Fodder expenditure proof", "Identity proof"],
    applications: [
      { id: "APP-002", schemeId: "SCH-1002", applicantName: "Ravi Kumar", submittedAt: "1 day ago", status: "Submitted", notes: "Awaiting review" },
    ],
  },
  {
    id: "SCH-1003",
    title: "Grievance Relief Support",
    category: "Scheme Grievance",
    description: "Tracks complaint redressal and provides temporary relief for unresolved service issues.",
    budget: "₹ 4.3 Cr",
    targetGroup: "Farmers with open complaints",
    priority: "Medium",
    status: "Active",
    criteria: { minMilkProcurement: 1800, minYearsOfFarming: 2, minArea: 1, requiresVerification: false },
    eligibilityCriteria: "Open grievance ticket, verified society membership and recent complaint details.",
    applicationFormFields: ["Complaint number", "Society reference", "Supporting statement"],
    applications: [],
  },
];

const seedActivities: ActivityLog[] = [
  { id: "ACT-01", title: "Application submitted", detail: "Asha Nair applied for Dairy Equipment Support", time: "2 hrs ago" },
  { id: "ACT-02", title: "Scheme updated", detail: "Milk Productivity Grant moved to review", time: "1 day ago" },
  { id: "ACT-03", title: "Eligibility engine", detail: "Eligibility rules were recalculated for 3 schemes", time: "2 days ago" },
];

const defaultProfile: FarmerProfile = {
  name: "Asha Nair",
  milkProcurement: 3200,
  yearsOfFarming: 7,
  landArea: 4.8,
  loanBalance: 180000,
  verificationStatus: "Verified",
  village: "Kallur",
};

const initialFormState: SchemeFormState = {
  title: "",
  category: "",
  description: "",
  budget: "",
  targetGroup: "",
  priority: "Medium",
  eligibilityCriteria: "",
  applicationFormFields: "",
  minMilkProcurement: "2500",
  minYearsOfFarming: "3",
  minArea: "2",
  requiresVerification: true,
};

const getStoredValue = <T,>(key: string, fallback: T): T => {
  if (typeof window === "undefined") {
    return fallback;
  }

  const saved = window.localStorage.getItem(key);
  if (!saved) {
    return fallback;
  }

  try {
    return JSON.parse(saved) as T;
  } catch {
    return fallback;
  }
};

const evaluateEligibility = (profile: FarmerProfile, scheme: SchemeRecord): { status: EligibilityStatus; score: number; summary: string } => {
  let score = 20;
  const reasons: string[] = [];

  if (profile.milkProcurement >= scheme.criteria.minMilkProcurement) {
    score += 30;
    reasons.push("Procurement history meets the minimum threshold");
  } else {
    reasons.push("Milk procurement needs to improve to meet the threshold");
  }

  if (profile.yearsOfFarming >= scheme.criteria.minYearsOfFarming) {
    score += 25;
    reasons.push("Core farming experience is sufficient");
  } else {
    reasons.push("Farming experience is below the benchmark");
  }

  if (profile.landArea >= scheme.criteria.minArea) {
    score += 15;
    reasons.push("Farm area meets the minimum requirement");
  } else {
    reasons.push("Farm area falls short of the minimum requirement");
  }

  if (profile.verificationStatus === "Verified" || !scheme.criteria.requiresVerification) {
    score += 10;
    reasons.push("Farmer profile is verified");
  } else {
    reasons.push("Verification is still pending");
  }

  const hasRequiredScore = score >= 75;
  const status: EligibilityStatus = hasRequiredScore ? "Eligible" : score >= 55 ? "In Review" : "Not Eligible";

  return {
    status,
    score,
    summary: reasons.join(" • "),
  };
};

const SchemeManagement = () => {
  const [schemes, setSchemes] = useState<SchemeRecord[]>(() => getStoredValue("milmaSchemes", seedSchemes));
  const [activities, setActivities] = useState<ActivityLog[]>(() => getStoredValue("milmaSchemeActivities", seedActivities));
  const [formValues, setFormValues] = useState<SchemeFormState>(initialFormState);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const storedSession = getStoredSession();
  const currentRole = storedSession?.role ?? "P&I Officer";
  const normalizedRole = currentRole?.toLowerCase() ?? "";
  const isFarmerRole = normalizedRole.includes("farmer") || normalizedRole.includes("dcs") || currentRole === "Farmer / DCS Staff";
  const isAdminRole = !isFarmerRole && (
    normalizedRole.includes("admin") ||
    normalizedRole.includes("officer") ||
    normalizedRole.includes("supervisor") ||
    normalizedRole.includes("head") ||
    normalizedRole.includes("director") ||
    normalizedRole.includes("finance")
  );

  const farmerProfile = useMemo<FarmerProfile>(() => {
    const storedProfile = typeof window !== "undefined" ? window.localStorage.getItem("milmaFarmerProfile") : null;
    if (!storedProfile) {
      return defaultProfile;
    }

    try {
      return JSON.parse(storedProfile) as FarmerProfile;
    } catch {
      return defaultProfile;
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("milmaSchemes", JSON.stringify(schemes));
    }
  }, [schemes]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("milmaSchemeActivities", JSON.stringify(activities));
    }
  }, [activities]);

  const schemeViews = useMemo(() => {
    const enriched = schemes.map((scheme) => ({
      ...scheme,
      eligibility: evaluateEligibility(farmerProfile, scheme),
    }));

    return {
      active: enriched.filter((scheme) => scheme.status === "Active" || scheme.status === "Approved"),
      eligible: enriched.filter((scheme) => scheme.eligibility.status === "Eligible"),
      inReview: enriched.filter((scheme) => scheme.eligibility.status === "In Review"),
      all: enriched,
    };
  }, [farmerProfile, schemes]);

  const stats = useMemo(
    () => [
      { label: "Active schemes", value: String(schemeViews.active.length) },
      { label: "Eligible now", value: String(schemeViews.eligible.length) },
      { label: "Pending reviews", value: String(schemes.reduce((total, scheme) => total + scheme.applications.filter((item) => item.status === "Submitted" || item.status === "Under Review").length, 0)) },
      { label: "Budget focus", value: "₹ 45.5 Cr" },
    ],
    [schemeViews.active.length, schemeViews.eligible.length, schemes],
  );

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = event.target;

    if (type === "checkbox") {
      const target = event.target as HTMLInputElement;
      setFormValues((current) => ({ ...current, [name]: target.checked }));
      return;
    }

    setFormValues((current) => ({ ...current, [name]: value }));
  };

  const handleCreateScheme = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextScheme: SchemeRecord = {
      id: `SCH-${Date.now()}`,
      title: formValues.title,
      category: formValues.category,
      description: formValues.description,
      budget: formValues.budget,
      targetGroup: formValues.targetGroup,
      priority: formValues.priority,
      status: "Active",
      criteria: {
        minMilkProcurement: Number(formValues.minMilkProcurement || 0),
        minYearsOfFarming: Number(formValues.minYearsOfFarming || 0),
        minArea: Number(formValues.minArea || 0),
        requiresVerification: formValues.requiresVerification,
      },
      eligibilityCriteria: formValues.eligibilityCriteria,
      applicationFormFields: formValues.applicationFormFields.split(",").map((item) => item.trim()).filter(Boolean),
      applications: [],
    };

    setSchemes((current) => [nextScheme, ...current]);
    setActivities((current) => [
      { id: `ACT-${Date.now()}`, title: "Scheme added", detail: `${nextScheme.title} was created by the admin workspace`, time: "Just now" },
      ...current,
    ]);
    setIsModalOpen(false);
    setFormValues(initialFormState);
  };

  const handleApply = (schemeId: string) => {
    const scheme = schemes.find((item) => item.id === schemeId);
    if (!scheme) {
      return;
    }

    const application: SchemeApplication = {
      id: `APP-${Date.now()}`,
      schemeId,
      applicantName: farmerProfile.name,
      submittedAt: "Just now",
      status: "Submitted",
      notes: "Applied through the farmer workspace",
    };

    setSchemes((current) => current.map((item) => item.id === schemeId ? { ...item, applications: [application, ...item.applications], status: item.status === "Draft" ? "In Review" : item.status } : item));
    setActivities((current) => [
      { id: `ACT-${Date.now()}`, title: "Application submitted", detail: `${farmerProfile.name} applied for ${scheme.title}`, time: "Just now" },
      ...current,
    ]);
  };

  const handleApplicationAction = (schemeId: string, applicationId: string, nextStatus: ApplicationStatus) => {
    setSchemes((current) => current.map((scheme) => {
      if (scheme.id !== schemeId) {
        return scheme;
      }

      return {
        ...scheme,
        applications: scheme.applications.map((application) => application.id === applicationId ? { ...application, status: nextStatus } : application),
      };
    }));

    const targetScheme = schemes.find((scheme) => scheme.id === schemeId);
    if (targetScheme) {
      setActivities((current) => [
        { id: `ACT-${Date.now()}`, title: "Application reviewed", detail: `${targetScheme.title} moved to ${nextStatus.toLowerCase()}`, time: "Just now" },
        ...current,
      ]);
    }
  };

  const handleStatusChange = (schemeId: string, nextStatus: SchemeStatus) => {
    setSchemes((current) => current.map((scheme) => scheme.id === schemeId ? { ...scheme, status: nextStatus } : scheme));
    const targetScheme = schemes.find((scheme) => scheme.id === schemeId);
    if (targetScheme) {
      setActivities((current) => [
        { id: `ACT-${Date.now()}`, title: "Scheme updated", detail: `${targetScheme.title} moved to ${nextStatus}`, time: "Just now" },
        ...current,
      ]);
    }
  };

  return (
    <div
      className="scheme-management-page"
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
      <div className="scheme-management-shell">
        <div className="scheme-management-header">
          <div>
            <p className="scheme-management-eyebrow">Scheme management</p>
            <h1>Farmer schemes, eligibility intelligence and admin operations</h1>
            <p className="scheme-management-subtitle">
              Farmers can see what they are eligible for, apply directly, and admins can add schemes, configure eligibility, and process applications from one place.
            </p>
          </div>
          <div className="scheme-management-header__actions">
            <button type="button" className="scheme-management-cta" onClick={() => setIsModalOpen(true)}>
              + Add scheme
            </button>
            <Link to="/dashboard" className="scheme-management-link">
              ← Back to dashboard
            </Link>
          </div>
        </div>

        <div className="scheme-management-stats">
          {stats.map((item) => (
            <div key={item.label} className="scheme-management-stat-card">
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>

        <section className="scheme-management-grid">
          {isFarmerRole && (
            <div className="scheme-management-column">
              <div className="scheme-management-panel">
                <div className="panel-heading">
                  <div>
                    <p className="panel-eyebrow">Farmer workspace</p>
                    <h2>Current schemes and automatic eligibility</h2>
                  </div>
                  <span className="panel-badge">Role: {currentRole}</span>
                </div>

                <div className="farmer-profile-card">
                  <div>
                    <p className="detail-card__label">Eligibility engine</p>
                    <h3>{farmerProfile.name}</h3>
                    <p>{farmerProfile.village} • {farmerProfile.milkProcurement} L/day • {farmerProfile.yearsOfFarming} years</p>
                  </div>
                  <div className="farmer-profile-card__metrics">
                    <span>Verified: {farmerProfile.verificationStatus}</span>
                    <span>Area: {farmerProfile.landArea} acres</span>
                  </div>
                </div>

                <div className="split-grid">
                  <div className="split-panel">
                    <div className="split-panel__header">
                      <h3>Current schemes</h3>
                      <span>{schemeViews.active.length} active</span>
                    </div>
                    {schemeViews.active.map((scheme) => (
                      <article key={scheme.id} className="scheme-card">
                        <div className="scheme-card__top">
                          <div>
                            <h4>{scheme.title}</h4>
                            <p>{scheme.category}</p>
                          </div>
                          <span className={`scheme-chip scheme-chip--${scheme.status.replace(/\s/g, "")}`}>{scheme.status}</span>
                        </div>
                        <p className="scheme-card__description">{scheme.description}</p>
                        <div className="scheme-card__meta">
                          <span>Budget {scheme.budget}</span>
                          <span>Priority {scheme.priority}</span>
                        </div>
                        <div className="eligibility-pill">{scheme.eligibility.status} • {scheme.eligibility.score}/100</div>
                        <p className="scheme-card__summary">{scheme.eligibility.summary}</p>
                        <div className="scheme-card__footer">
                          <span>{scheme.applications.length} applications</span>
                          <button type="button" className="scheme-action-button" onClick={() => handleApply(scheme.id)}>
                            Apply now
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>

                  <div className="split-panel">
                    <div className="split-panel__header">
                      <h3>Eligible options</h3>
                      <span>{schemeViews.eligible.length} ready</span>
                    </div>
                    {schemeViews.eligible.map((scheme) => (
                      <article key={scheme.id} className="scheme-card">
                        <div className="scheme-card__top">
                          <div>
                            <h4>{scheme.title}</h4>
                            <p>{scheme.category}</p>
                          </div>
                          <span className="scheme-chip scheme-chip--Eligible">Eligible</span>
                        </div>
                        <p className="scheme-card__description">{scheme.eligibilityCriteria}</p>
                        <div className="scheme-card__meta">
                          <span>Target {scheme.targetGroup}</span>
                          <span>Form {scheme.applicationFormFields.length} fields</span>
                        </div>
                        <div className="application-form-preview">
                          {scheme.applicationFormFields.map((field) => <span key={field}>{field}</span>)}
                        </div>
                        <div className="scheme-card__footer">
                          <span>Priority {scheme.priority}</span>
                          <button type="button" className="scheme-action-button" onClick={() => handleApply(scheme.id)}>
                            Apply
                          </button>
                        </div>
                      </article>
                    ))}
                    {schemeViews.eligible.length === 0 && (
                      <div className="empty-state">No eligible schemes right now. The engine will update once the profile is refreshed.</div>
                    )}
                  </div>
                </div>
              </div>

              <div className="scheme-management-panel">
                <div className="panel-heading">
                  <div>
                    <p className="panel-eyebrow">Recent activity</p>
                    <h2>Scheme events and workflow updates</h2>
                  </div>
                </div>
                <div className="activity-list">
                  {activities.slice(0, 5).map((item) => (
                    <div key={item.id} className="activity-item">
                      <div>
                        <strong>{item.title}</strong>
                        <p>{item.detail}</p>
                      </div>
                      <span>{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {isAdminRole && (
            <div className="scheme-management-column">
              <div className="scheme-management-panel">
                <div className="panel-heading">
                  <div>
                    <p className="panel-eyebrow">Admin controls</p>
                    <h2>Manage schemes, eligibility and application processing</h2>
                  </div>
                </div>

                <div className="admin-actions-list">
                  {schemes.map((scheme) => (
                    <article key={scheme.id} className="admin-scheme-card">
                      <div className="scheme-card__top">
                        <div>
                          <h4>{scheme.title}</h4>
                          <p>{scheme.category}</p>
                        </div>
                        <span className={`scheme-chip scheme-chip--${scheme.status.replace(/\s/g, "")}`}>{scheme.status}</span>
                      </div>
                      <p className="scheme-card__description">{scheme.description}</p>
                      <div className="scheme-card__meta">
                        <span>{scheme.priority} priority</span>
                        <span>{scheme.applications.length} applications</span>
                      </div>
                      <div className="admin-pill-row">
                        <button type="button" className="scheme-action-button secondary" onClick={() => handleStatusChange(scheme.id, "Active")}>Set active</button>
                        <button type="button" className="scheme-action-button secondary" onClick={() => handleStatusChange(scheme.id, "In Review")}>In review</button>
                        <button type="button" className="scheme-action-button secondary" onClick={() => handleStatusChange(scheme.id, "Approved")}>Approve</button>
                      </div>
                      <div className="application-list">
                        {scheme.applications.length === 0 ? (
                          <p className="empty-state">No applications yet.</p>
                        ) : scheme.applications.map((application) => (
                          <div key={application.id} className="application-row">
                            <div>
                              <strong>{application.applicantName}</strong>
                              <p>{application.notes}</p>
                            </div>
                            <div className="application-row__actions">
                              <span className="application-status">{application.status}</span>
                              <button type="button" className="tiny-button" onClick={() => handleApplicationAction(scheme.id, application.id, "Approved")}>Approve</button>
                              <button type="button" className="tiny-button" onClick={() => handleApplicationAction(scheme.id, application.id, "Rejected")}>Reject</button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>
      </div>

      {isModalOpen && (
        <div className="scheme-modal-backdrop" role="dialog" aria-modal="true">
          <div className="scheme-modal">
            <div className="panel-heading">
              <div>
                <p className="panel-eyebrow">Create new scheme</p>
                <h2>Formulate, configure and launch a scheme</h2>
              </div>
              <button type="button" className="tiny-button" onClick={() => setIsModalOpen(false)}>Close</button>
            </div>
            <form className="scheme-form" onSubmit={handleCreateScheme}>
              <div className="form-grid">
                <label>
                  <span>Scheme title</span>
                  <input name="title" value={formValues.title} onChange={handleChange} required />
                </label>
                <label>
                  <span>Category</span>
                  <input name="category" value={formValues.category} onChange={handleChange} required />
                </label>
                <label>
                  <span>Budget</span>
                  <input name="budget" value={formValues.budget} onChange={handleChange} required />
                </label>
                <label>
                  <span>Target group</span>
                  <input name="targetGroup" value={formValues.targetGroup} onChange={handleChange} required />
                </label>
                <label>
                  <span>Priority</span>
                  <select name="priority" value={formValues.priority} onChange={handleChange}>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </label>
                <label className="checkbox-row">
                  <input name="requiresVerification" type="checkbox" checked={formValues.requiresVerification} onChange={handleChange} />
                  <span>Requires verification</span>
                </label>
              </div>

              <label>
                <span>Description</span>
                <textarea name="description" value={formValues.description} onChange={handleChange} rows={3} required />
              </label>

              <label>
                <span>Eligibility criteria</span>
                <textarea name="eligibilityCriteria" value={formValues.eligibilityCriteria} onChange={handleChange} rows={3} required />
              </label>

              <label>
                <span>Application form fields (comma separated)</span>
                <textarea name="applicationFormFields" value={formValues.applicationFormFields} onChange={handleChange} rows={3} placeholder="Milk record, identity proof, consent form" />
              </label>

              <div className="form-grid">
                <label>
                  <span>Minimum milk procurement</span>
                  <input name="minMilkProcurement" type="number" value={formValues.minMilkProcurement} onChange={handleChange} />
                </label>
                <label>
                  <span>Minimum farming years</span>
                  <input name="minYearsOfFarming" type="number" value={formValues.minYearsOfFarming} onChange={handleChange} />
                </label>
                <label>
                  <span>Minimum area</span>
                  <input name="minArea" type="number" value={formValues.minArea} onChange={handleChange} />
                </label>
              </div>

              <div className="form-actions">
                <button type="button" className="tiny-button" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="scheme-management-cta">Save scheme</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SchemeManagement;
