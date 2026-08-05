export interface SchemeRecord {
  id: string;
  title: string;
  category: string;
  status: "Active" | "Applied" | "Eligible" | "Pending Approval" | "Approved" | "Rejected";
  priority: "High" | "Medium" | "Low";
  eligibility: string;
  amount: string;
  disbursed: string;
  target: string;
  progress: number;
  ownerRoles: string[];
}

export interface FinanceMetric {
  label: string;
  value: string;
  change: string;
  status: "positive" | "neutral" | "negative";
}

export interface RolePanel {
  role: string;
  title: string;
  description: string;
  actions: { label: string; detail: string }[];
}

export const schemeRecords: SchemeRecord[] = [
  {
    id: "SCH-001",
    title: "Dairy Equipment Support",
    category: "Equipment Disbursement",
    status: "Active",
    priority: "High",
    eligibility: "Smallholder farmers with verified procurement history",
    amount: "₹ 25.0 Cr",
    disbursed: "₹ 18.4 Cr",
    target: "4,200 beneficiaries",
    progress: 74,
    ownerRoles: ["Finance Head", "P&I Section Head", "Unit Head", "Field Supervisor"],
  },
  {
    id: "SCH-002",
    title: "Milk Productivity Grant",
    category: "Financial Assistance",
    status: "Applied",
    priority: "High",
    eligibility: "Farmers with 10+ years of procurement records",
    amount: "₹ 16.2 Cr",
    disbursed: "₹ 8.7 Cr",
    target: "3,800 beneficiaries",
    progress: 54,
    ownerRoles: ["Farmer / DCS Staff", "Field Supervisor", "P&I Officer"],
  },
  {
    id: "SCH-003",
    title: "Grievance Response Fund",
    category: "Scheme Grievance",
    status: "Eligible",
    priority: "Medium",
    eligibility: "Registered field units with unresolved complaints",
    amount: "₹ 4.3 Cr",
    disbursed: "₹ 1.1 Cr",
    target: "120 issues",
    progress: 28,
    ownerRoles: ["P&I Officer", "Section Head", "Managing Director"],
  },
  {
    id: "SCH-004",
    title: "Arrear Recovery Digitization",
    category: "Recovery",
    status: "Pending Approval",
    priority: "High",
    eligibility: "Arrear monitoring units and finance controllers",
    amount: "₹ 9.0 Cr",
    disbursed: "₹ 0.0 Cr",
    target: "2,900 accounts",
    progress: 12,
    ownerRoles: ["Finance Head", "P&I Department Admin", "Managing Director"],
  },
  {
    id: "SCH-005",
    title: "Budgetary Control Initiative",
    category: "Budgeting & MIS",
    status: "Approved",
    priority: "Medium",
    eligibility: "Finance department and head office units",
    amount: "₹ 12.5 Cr",
    disbursed: "₹ 7.8 Cr",
    target: "18 budgets",
    progress: 63,
    ownerRoles: ["Finance Head", "Managing Director", "Functional Head"],
  },
];

export const financeMetrics: FinanceMetric[] = [
  {
    label: "Total Credit",
    value: "₹ 82.3 Cr",
    change: "+12.8%",
    status: "positive",
  },
  {
    label: "Total Debit",
    value: "₹ 45.6 Cr",
    change: "-4.2%",
    status: "negative",
  },
  {
    label: "Budget Utilization",
    value: "72%",
    change: "+6.0%",
    status: "positive",
  },
  {
    label: "Recovery Progress",
    value: "₹ 11.6 Cr",
    change: "+9.5%",
    status: "positive",
  },
];

export const rolePanels: RolePanel[] = [
  {
    role: "Farmer / DCS Staff",
    title: "Your scheme workspace",
    description: "View eligible programs, applied applications and status updates for your dairy operations.",
    actions: [
      { label: "Apply for eligible scheme", detail: "Submit new requests for milk procurement and equipment support." },
      { label: "Track application status", detail: "See where your application is in the approval workflow." },
      { label: "Raise grievance", detail: "Escalate issues quickly through the scheme grievance channel." },
    ],
  },
  {
    role: "Field Supervisor",
    title: "Field coordinator dashboard",
    description: "Verify beneficiary eligibility, recommend applications, and monitor scheme rollouts in your area.",
    actions: [
      { label: "Verify applicants", detail: "Confirm field eligibility for pending applications." },
      { label: "Recommend beneficiaries", detail: "Forward high-priority cases to P&I section head." },
      { label: "Monitor arrear recovery", detail: "Track collections and digitized arrear portfolios." },
    ],
  },
  {
    role: "P&I Officer",
    title: "Program & incentives control",
    description: "Manage scheme eligibility, priority criteria, application processing and disbursement recommendations.",
    actions: [
      { label: "Review applications", detail: "Evaluate applicant fit for dynamic eligibility engine criteria." },
      { label: "Approve disbursements", detail: "Recommend funding and equipment support to the finance team." },
      { label: "Manage grievances", detail: "Resolve beneficiary complaints within the scheme workflow." },
    ],
  },
  {
    role: "Finance Head",
    title: "Finance operations hub",
    description: "Control budgets, approvals, disbursements and recovery across scheme finance modules.",
    actions: [
      { label: "Manage chart of accounts", detail: "Map scheme budgets to financial ledgers." },
      { label: "Approve disbursements", detail: "Authorize funds for active and approved schemes." },
      { label: "Monitor budget controls", detail: "Track budget utilization and budgetary appropriations." },
    ],
  },
  {
    role: "Managing Director",
    title: "Leadership command center",
    description: "See the big picture across scheme formulation, approvals, finance and recovery performance.",
    actions: [
      { label: "Review program health", detail: "Assess scheme outcomes and financial MIS reports." },
      { label: "Approve major budgets", detail: "Authorize strategic scheme appropriations and disbursements." },
      { label: "Track recovery", detail: "Monitor arrear collection and digital recovery progress." },
    ],
  },
];

export const summaryWidgets = [
  {
    title: "Current schemes",
    value: "3",
    detail: "Active and in-progress schemes",
    color: "#0EA5E9",
  },
  {
    title: "Eligible now",
    value: "5",
    detail: "Programs your role qualifies for",
    color: "#059669",
  },
  {
    title: "Applied schemes",
    value: "2",
    detail: "Applications awaiting review",
    color: "#F59E0B",
  },
  {
    title: "Total finance",
    value: "₹ 82.3 Cr",
    detail: "Credit / debit summary",
    color: "#9333EA",
  },
];
