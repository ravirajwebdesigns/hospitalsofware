import React, { useState } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Sidebar from "./Components/Sidebar";
import AdminDashboard from "./Pages/Admin/AdminDashboard";
import DoctorDashboard from "./Pages/Doctor/DoctorDashboard";
import PatientDashboard from "./Pages/Patient/PatientDashboard";
import AppointmentPage from "./Pages/Doctor/AppointmentPage";
import Prescriptions from "./Pages/Prescriptions/Prescriptions";
import PrescriptionsDetails from "./Pages/Prescriptions/PrescriptionsDetails";
import PrescriptionsList from "./Pages/Prescriptions/PrescriptionsList";
import Login from "./Pages/Auth/Login";
import SuperLogin from "./Pages/Auth/SuperLogin";
import { AuthProvider } from "./Context/AuthContext"; // ✅ correct import
import SuperAdminDash from "./Pages/Admin/SuperAdminDash";
import { useAuth } from "./Context/AuthContext";
import { Navigate } from "react-router-dom";

// useAuth

// Protected Route
// function ProtectedRoute({ children, allowedRoles }) {
//   // const { user } = useAuth();
//   // if (!user) return <Navigate to="/login" replace />;
//   // if (!allowedRoles.includes(user.role)) return <Navigate to="/" replace />;
//   // return children;
// }

function ProtectedRoute({ children, allowedRoles }) {
  const { user } = useAuth();
  console.log("user", user);

  console.log("ProtectedRoute -> role:", user?.role);
  console.log("ProtectedRoute -> allowed:", allowedRoles);

  if (!user) return <Navigate to="/SuperLogin" replace />;

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/superadmindash" replace />;
  }

  return children;
}

function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="relative h-screen bg-gray-50  text-gray-900 dark:text-gray-100 overflow-hidden transition-colors">
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <div
        className={`transition-all duration-300 ${
          isSidebarOpen ? "lg:ml-64" : "ml-0"
        }`}
      >
        <Header isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
        <main className="p-4 md:p-6 overflow-y-auto h-[calc(100vh-64px)]">
          <Routes>
            <Route
              path="/super-admin"
              element={
                <ProtectedRoute allowedRoles={["super-admin"]}>
                  <SuperAdminDash />
                </ProtectedRoute>
              }
            />
            <Route
              path="/"
              element={
                <ProtectedRoute allowedRoles={["hospital-admin"]}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/doctordash"
              element={
                <ProtectedRoute allowedRoles={["doctor", "hospital-admin"]}>
                  <DoctorDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/Patientdash"
              element={
                <ProtectedRoute allowedRoles={["patient", "hospital-admin"]}>
                  <PatientDashboard />
                </ProtectedRoute>
              }
            />
            <Route path="/AppointmentPage" element={<AppointmentPage />} />
            <Route path="/Prescriptions" element={<Prescriptions />} />
            <Route path="/PrescriptionsList" element={<PrescriptionsList />} />
            <Route
              path="/PrescriptionsDetails"
              element={<PrescriptionsDetails />}
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/*" element={<Layout />} />
          <Route path="/SuperLogin" element={<SuperLogin />} />
          <Route path="/*" element={<Layout />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
