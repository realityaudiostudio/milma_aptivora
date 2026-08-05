import { type ReactNode } from "react";
import Sidebar from "../components/Sidebar/Sidebar";

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#F8FAFC" }}>
      <Sidebar />
      <main style={{ flex: 1, padding: "1.5rem", minWidth: 0 }}>
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
