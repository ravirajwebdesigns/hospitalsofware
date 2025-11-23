import React from "react";
import DashboardHeader from "../../Components/Patient/DashboardHeader";
import StatCard from "../../Components/Patient/StatCard";
import MyDoctors from "../../Components/Patient/MyDoctors";
import Prescriptions from "../../Components/Patient/Prescriptions";
import RecentActivity from "../../Components/Patient/RecentActivity";
import Vitals from "../../Components/Patient/Vitals";
import ConsultationChart from "../../Components/Patient/ConsultationChart";
import RecentTransactions from "../../Components/Patient/RecentTransactions";
import RecentAppointments from "../../Components/Patient/RecentAppointments";

export default function PatientDashboard() {
  const stats = [
    {
      title: "Total Appointments",
      value: "24",
      trend: "+95%",
      trendColor: "text-green-500",
      iconBg: "bg-blue-500",
      icon: "ti-calendar-heart",
      subtitle: "in last 7 days",
    },
    {
      title: "Online Consultations",
      value: "36",
      trend: "-15%",
      trendColor: "text-red-500",
      iconBg: "bg-red-500",
      icon: "ti-users",
      subtitle: "in last 7 days",
    },
    {
      title: "Blood Pressure",
      value: "89",
      unit: "g/dl",
      trend: "+95%",
      trendColor: "text-green-500",
      iconBg: "bg-green-500",
      icon: "ti-activity",
    },
    {
      title: "Heart Rate",
      value: "87",
      unit: "bpm",
      trend: "+95%",
      trendColor: "text-green-500",
      iconBg: "bg-pink-500",
      icon: "ti-heartbeat",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50  text-gray-800 dark:text-gray-100 p-6">
      {/* Header */}
      <DashboardHeader />

      {/* Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
        {stats.map((card, index) => (
          <StatCard key={index} {...card} />
        ))}
      </div>

      {/* Main content sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <MyDoctors />
        <Prescriptions />
        <RecentActivity />
      </div>

      {/* Vitals Section */}
      <Vitals />

      {/* Consultation Chart and Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <ConsultationChart />
        <RecentTransactions />
      </div>

      {/* Recent Appointments */}
      <RecentAppointments />
    </div>
  );
}
