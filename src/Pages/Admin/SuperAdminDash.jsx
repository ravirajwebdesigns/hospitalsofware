import React from "react";
import SurveyChart from "../../Components/Admin/SurveyChart";
import TopPatients from "../../Components/Admin/TopPatients";
import Header from "../../Components/Admin/Header";
import CardDashboard from "../../Components/Admin/CardDashboard";
import AppointmentsCard from "../../Components/Admin/AppointmentsCard";
import PopularDoctors from "../../Components/Admin/PopularDoctors";

export default function SuperAdminDash() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <Header />

      {/* Dashboard Cards (Removed extra grid wrapper) */}
      <CardDashboard />

      <div className="grid grid-cols-1 xl:grid-cols-1 gap-4">
        <SurveyChart />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <AppointmentsCard />
        <PopularDoctors />
        <TopPatients />
      </div>
    </div>
  );
}
