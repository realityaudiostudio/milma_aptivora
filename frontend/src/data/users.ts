export interface RoleOption {
  value: string;
  label: string;
  description: string;
}

export interface UserAccount {
  username: string;
  password: string;
  role: string;
}

export interface SessionData {
  isAuthenticated: boolean;
  username: string;
  role: string;
  loginTime: string;
  isDemoSession?: boolean;
}

const STORAGE_USERS_KEY = "milmaUsers";
const STORAGE_SESSION_KEY = "dairysoftSession";

export const roleOptions: RoleOption[] = [
  {
    value: "Farmer / DCS Staff",
    label: "Farmer / DCS Staff",
    description: "Access farmer-facing assistance and cooperative society application workflows.",
  },
  {
    value: "Field Supervisor",
    label: "Field Supervisor",
    description: "Responsible for field verification and forwarding scheme applications.",
  },
  {
    value: "P&I Officer",
    label: "P&I Officer",
    description: "Manages performance, incentives and scheme approvals for dairy staff.",
  },
  {
    value: "Section Head",
    label: "Section Head",
    description: "Oversees section-level operations and application reviews.",
  },
  {
    value: "Unit Head",
    label: "Unit Head",
    description: "Manages unit productivity, financial assistance and reporting.",
  },
  {
    value: "Functional Head",
    label: "Functional Head",
    description: "Leads the functional team for scheme management and compliance.",
  },
  {
    value: "P&I Officer HO",
    label: "P&I Officer HO",
    description: "Handles head office P&I operations and cross-unit coordination.",
  },
  {
    value: "Managing Director",
    label: "Managing Director",
    description: "Provides executive oversight of the portal and policy governance.",
  },
  {
    value: "Finance Head",
    label: "Finance Head",
    description: "Reviews financial assistance requests and manages budget approvals.",
  },
  {
    value: "P&I Department Admin",
    label: "P&I Department Admin",
    description: "Administers user roles, access and department-level process management.",
  },
];

export const initialUsers: UserAccount[] = [
  {
    username: "farmer01",
    password: "Farmer@123",
    role: "Farmer / DCS Staff",
  },
  {
    username: "supervisor",
    password: "Field@123",
    role: "Field Supervisor",
  },
  {
    username: "pinofficer",
    password: "PI@1234",
    role: "P&I Officer",
  },
  {
    username: "sectionhead",
    password: "Section@123",
    role: "Section Head",
  },
  {
    username: "unithead",
    password: "Unit@123",
    role: "Unit Head",
  },
  {
    username: "functional",
    password: "Function@123",
    role: "Functional Head",
  },
  {
    username: "hoofficer",
    password: "HO@1234",
    role: "P&I Officer HO",
  },
  {
    username: "mdirector",
    password: "MD@1234",
    role: "Managing Director",
  },
  {
    username: "financehead",
    password: "Finance@123",
    role: "Finance Head",
  },
  {
    username: "adminpi",
    password: "AdminPI@123",
    role: "P&I Department Admin",
  },
];

export const users: UserAccount[] = initialUsers;

export const loadUsers = (): UserAccount[] => {
  if (typeof window === "undefined") return initialUsers;

  const storedUsers = window.localStorage.getItem(STORAGE_USERS_KEY);
  if (!storedUsers) return initialUsers;

  try {
    const parsed = JSON.parse(storedUsers);
    return Array.isArray(parsed) ? parsed : initialUsers;
  } catch {
    return initialUsers;
  }
};

export const saveUsers = (users: UserAccount[]) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
};

export const createDemoSession = (role: string): SessionData => ({
  isAuthenticated: true,
  username: role === "Farmer / DCS Staff" ? "demo.farmer" : "demo.admin",
  role,
  loginTime: new Date().toISOString(),
  isDemoSession: true,
});

export const setStoredSession = (session: SessionData) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(session));
};

export const getStoredSession = (): SessionData | null => {
  if (typeof window === "undefined") return null;

  const storedSession = window.localStorage.getItem(STORAGE_SESSION_KEY);
  if (!storedSession) return null;

  try {
    const parsed = JSON.parse(storedSession);
    return parsed && typeof parsed === "object" && typeof parsed.role === "string" ? parsed as SessionData : null;
  } catch {
    return null;
  }
};

export const initializeDemoSession = () => {
  if (typeof window === "undefined") return null;

  const params = new URLSearchParams(window.location.search);
  const demoRole = params.get("demoRole");

  if (demoRole === "farmer") {
    const session = createDemoSession("Farmer / DCS Staff");
    setStoredSession(session);
    return session;
  }

  if (demoRole === "admin") {
    const session = createDemoSession("P&I Department Admin");
    setStoredSession(session);
    return session;
  }

  return getStoredSession();
};
