import { Routes, Route, Navigate } from "react-router-dom";
import { BarChart3, Bell, History, Settings as SettingsIcon } from "lucide-react";

import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./components/DashboardLayout";
import ComingSoon from "./components/ComingSoon";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";

import Dashboard from "./pages/Dashboard";
import Airports from "./pages/Airports";
import Flights from "./pages/Flights";
import AddFlight from "./pages/AddFlight";
import Airlines from "./pages/Airlines";
import Aircraft from "./pages/Aircraft";

export default function App() {
  return (
    <Routes>
      {/* Public pages */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Private pages (inside the sidebar layout) */}
      <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/airports" element={<Airports />} />
        <Route path="/flights" element={<Flights />} />
        <Route path="/flights/new" element={<AddFlight />} />
        <Route path="/airlines" element={<Airlines />} />
        <Route path="/aircraft" element={<Aircraft />} />

        {/* Pages without content yet */}
        <Route path="/reports" element={<ComingSoon icon={BarChart3} title="Reports" />} />
        <Route path="/notifications" element={<ComingSoon icon={Bell} title="Notifications" />} />
        <Route path="/activity-logs" element={<ComingSoon icon={History} title="Activity Logs" />} />
        <Route path="/settings" element={<ComingSoon icon={SettingsIcon} title="Settings" />} />
      </Route>

      {/* Anything else goes to the dashboard (which sends you to login if needed) */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}