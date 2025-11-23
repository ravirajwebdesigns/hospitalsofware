import React from "react";
import { FaPlus, FaCalendarAlt } from "react-icons/fa";

export default function Header() {
  return (
    <div className="flex flex-wrap items-center justify-between mb-6">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
        Doctor Dashboard
      </h1>

      <div className="flex gap-2 flex-wrap">
        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-md">
          <FaPlus /> New Appointment
        </button>

        <button className="flex items-center gap-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-600 text-sm font-medium px-4 py-2 rounded-md">
          <FaCalendarAlt /> Schedule Availability
        </button>
      </div>
    </div>
  );
}
