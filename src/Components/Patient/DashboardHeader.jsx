import React from "react";

export default function DashboardHeader() {
  return (
    <div className="flex flex-wrap items-center justify-between mb-6">
      <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100">
        Patient Dashboard
      </h4>
      <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium shadow">
        <i className="ti ti-plus text-base"></i> New Appointment
      </button>
    </div>
  );
}
