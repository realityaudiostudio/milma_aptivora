import { Navigate, Route, Routes } from "react-router-dom";
import Login from "../pages/auth/Login";
import SignUp from "../pages/auth/SignUp";
import ForgotPassword from "../pages/auth/ForgotPassword";
import OTP from "../pages/auth/OTP";
import ResetPassword from "../pages/auth/ResetPassword";
import Dashboard from "../pages/dashboard/Dashboard";
import SchemeManagement from "../pages/schemes/SchemeManagement";
import { initializeDemoSession } from "../data/users";

const AppRouter = () => {
  const demoSession = initializeDemoSession();
  const isAuthenticated = Boolean(demoSession?.isAuthenticated);

  return (
    <Routes>
      <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/otp" element={<OTP />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/dashboard/schemes" element={<SchemeManagement />} />
      <Route path="/scheme-management" element={<SchemeManagement />} />
      <Route path="/schemes" element={<SchemeManagement />} />
      <Route path="*" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />} />
    </Routes>
  );
};

export default AppRouter;
