// src/constants/theme.ts

export const APP = {
  name: "DairySoft",
  fullName: "MILMA Farmer Financial Assistance & Scheme Management Portal",
  version: "v1.0.0",
  organisation: "Thiruvananthapuram Regional Co-operative Milk Producers' Union Ltd (TRCMPU)",
  footer: "© 2026 MILMA - Kerala Co-operative Milk Marketing Federation",
};

export const COLORS = {
  // Primary Branding (Inspired by MILMA)
  primary: "#0B5FA5",          // MILMA Blue
  primaryDark: "#084C87",
  primaryLight: "#EAF4FF",

  // Accent
  accent: "#F4B236",           // Golden Top Bar
  accentLight: "#FFF6E5",

  // Backgrounds
  background: "#F5F7FB",
  surface: "#FFFFFF",
  sidebar: "#123C73",
  sidebarHover: "#19539F",

  // Text
  textPrimary: "#1E293B",
  textSecondary: "#64748B",
  textMuted: "#94A3B8",
  textWhite: "#FFFFFF",

  // Borders
  border: "#E2E8F0",

  // Status
  success: "#16A34A",
  warning: "#F59E0B",
  danger: "#DC2626",
  info: "#2563EB",

  // Dashboard Cards
  farmer: "#2563EB",
  scheme: "#0EA5E9",
  finance: "#059669",
  reports: "#7C3AED",
};

export const SHADOWS = {
  sm: "0 1px 2px rgba(0,0,0,0.05)",
  md: "0 4px 12px rgba(15,23,42,0.08)",
  lg: "0 10px 25px rgba(15,23,42,0.12)",
};

export const RADIUS = {
  sm: "6px",
  md: "10px",
  lg: "16px",
  xl: "22px",
};

export const TYPOGRAPHY = {
  fontFamily: `'Inter', 'Segoe UI', sans-serif`,
  headingWeight: 700,
  bodyWeight: 400,
  buttonWeight: 600,
};

export const ROLE_COLORS = {
  farmer: "#16A34A",
  dcs: "#0891B2",
  fieldSupervisor: "#2563EB",
  piOfficer: "#7C3AED",
  sectionHead: "#F59E0B",
  unitHead: "#0F766E",
  functionalHead: "#EA580C",
  piOfficerHO: "#8B5CF6",
  managingDirector: "#DC2626",
  finance: "#059669",
  admin: "#334155",
};

export const AUTH = {
  otpLength: 6,
  rememberMe: true,
  sessionExpiry: 60 * 60 * 24,
};

export const ROUTES = {
  LOGIN: "/login",
  FORGOT_PASSWORD: "/forgot-password",
  OTP: "/verify-otp",
  RESET_PASSWORD: "/reset-password",
  DASHBOARD: "/dashboard",
};