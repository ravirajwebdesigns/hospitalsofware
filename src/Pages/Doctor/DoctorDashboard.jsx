import React from "react";
import Header from "../../Components/Doctor/Header";
import SummaryCards from "../../Components/Doctor/SummaryCards";
import UpcomingAppointment from "../../Components/Doctor/UpcomingAppointment";
import RecentAppointments from "../../Components/Doctor/RecentAppointments";
import AppointmentStats from "../../Components/Doctor/AppointmentStats";
import Availability from "../../Components/Doctor/Availability";
import StatCards from "../../Components/Doctor/StatCards";
import TopPatients from "../../Components/Doctor/TopPatients";

export default function DoctorDashboard() {
  return (
    <div className="p-6 bg-gray-50  text-gray-900 dark:text-gray-100 min-h-screen transition-colors">
      <Header />
      <SummaryCards />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div>
          <UpcomingAppointment />
        </div>
        <div className="lg:col-span-2">
          <TopPatients />
        </div>
      </div>
      <div className="mt-5">
        <StatCards />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="">
          <AppointmentStats />
        </div>
        <div className="lg:col-span-2">
          <Availability />
        </div>
      </div>
      <div className="mt-5">
        <RecentAppointments />
      </div>
    </div>
  );
}
