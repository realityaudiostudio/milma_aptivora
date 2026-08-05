import { type ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <div className="auth-layout" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", background: "#F8FAFC" }}>
      <div style={{ width: "100%", maxWidth: "420px", background: "#FFF", borderRadius: "1rem", boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)", padding: "2rem" }}>
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
