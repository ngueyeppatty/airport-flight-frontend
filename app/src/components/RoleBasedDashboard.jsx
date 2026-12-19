import { useAuth } from "../context/AuthContext";
import Dashboard from "../pages/Dashboard";
import AirportAdminDashboard from "../pages/AirportAdminDashboard";

export default function RoleBasedDashboard() {
  const { user } = useAuth();

  if (user?.role === "airport_admin") {
    return <AirportAdminDashboard />;
  }

  return <Dashboard />;
}